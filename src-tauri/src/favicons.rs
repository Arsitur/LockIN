use crate::model::{valid_domain, valid_site_address};
use base64::{engine::general_purpose::STANDARD, Engine};
use regex::Regex;
use reqwest::{blocking::Client, header::LOCATION, Url};
use std::{io::Read, sync::LazyLock, time::Duration};

const MAX_HTML: usize = 192 * 1024;
const MAX_ICON: usize = 128 * 1024;
static CLIENT: LazyLock<Option<Client>> = LazyLock::new(|| {
    Client::builder()
        .user_agent(concat!("LockIN/", env!("CARGO_PKG_VERSION")))
        .connect_timeout(Duration::from_secs(2))
        .timeout(Duration::from_secs(4))
        .redirect(reqwest::redirect::Policy::none())
        .build()
        .ok()
});
static LINK: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r#"(?i)<link\b(?:[^"'<>]|"[^"]*"|'[^']*')*>"#).unwrap());
static ATTRIBUTE: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(r#"([a-zA-Z_:][a-zA-Z0-9_:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+))"#)
        .unwrap()
});

struct Site<'a> {
    host: &'a str,
    port: Option<u16>,
    local: bool,
}

impl Site<'_> {
    fn accepts(&self, url: &Url) -> bool {
        let Some(host) = url.host_str() else {
            return false;
        };
        if !matches!(url.scheme(), "http" | "https")
            || !url.username().is_empty()
            || url.password().is_some()
        {
            return false;
        }
        let same_host = if self.local {
            host == self.host
        } else {
            host.strip_prefix("www.").unwrap_or(host)
                == self.host.strip_prefix("www.").unwrap_or(self.host)
        };
        same_host
            && self.port.map_or_else(
                || url.port().is_none(),
                |port| url.port_or_known_default() == Some(port),
            )
    }

    fn fetch(&self, mut url: Url, limit: usize) -> Option<(Url, Vec<u8>)> {
        let client = CLIENT.as_ref()?;
        for _ in 0..4 {
            if !self.accepts(&url) {
                return None;
            }
            let response = client.get(url.clone()).send().ok()?;
            if response.status().is_redirection() {
                url = url
                    .join(response.headers().get(LOCATION)?.to_str().ok()?)
                    .ok()?;
                continue;
            }
            let mut bytes = Vec::new();
            response
                .error_for_status()
                .ok()?
                .take(limit as u64)
                .read_to_end(&mut bytes)
                .ok()?;
            return Some((url, bytes));
        }
        None
    }

    fn icon(&self, url: Url) -> Option<String> {
        let (_, bytes) = self.fetch(url, MAX_ICON + 1)?;
        if bytes.len() > MAX_ICON {
            return None;
        }
        let mime = image_mime(&bytes)?;
        Some(format!("data:{mime};base64,{}", STANDARD.encode(bytes)))
    }
}

fn icon_links(html: &str) -> impl Iterator<Item = &str> {
    LINK.find_iter(html).filter_map(|link| {
        let mut rel = "";
        let mut href = "";
        for attr in ATTRIBUTE.captures_iter(link.as_str()) {
            let name = attr.get(1)?.as_str();
            let value = (2..=4).find_map(|index| attr.get(index))?.as_str();
            if name.eq_ignore_ascii_case("rel") {
                rel = value;
            } else if name.eq_ignore_ascii_case("href") {
                href = value;
            }
        }
        (!href.is_empty()
            && rel.split_ascii_whitespace().any(|token| {
                token.eq_ignore_ascii_case("icon") || token.eq_ignore_ascii_case("apple-touch-icon")
            }))
        .then_some(href)
    })
}

fn image_mime(bytes: &[u8]) -> Option<&'static str> {
    if bytes.starts_with(b"\x00\x00\x01\x00") {
        Some("image/x-icon")
    } else if bytes.starts_with(b"\x89PNG\r\n\x1a\n") {
        Some("image/png")
    } else if bytes.starts_with(b"\xff\xd8\xff") {
        Some("image/jpeg")
    } else if bytes.starts_with(b"GIF87a") || bytes.starts_with(b"GIF89a") {
        Some("image/gif")
    } else if bytes.starts_with(b"RIFF") && bytes.get(8..12) == Some(b"WEBP") {
        Some("image/webp")
    } else {
        let text = std::str::from_utf8(bytes)
            .ok()?
            .trim_start_matches('\u{feff}')
            .trim_start();
        let root = if text.starts_with("<?xml") {
            text.split_once("?>")?.1.trim_start()
        } else {
            text
        };
        (root.starts_with("<svg ") || root.starts_with("<svg>") || root.starts_with("<svg\n"))
            .then_some("image/svg+xml")
    }
}

pub fn load(address: &str) -> Option<String> {
    if !valid_site_address(address) {
        return None;
    }
    let (host, port) = address
        .rsplit_once(':')
        .and_then(|(host, port)| Some((host, Some(port.parse().ok()?))))
        .unwrap_or((address, None));
    let local = !valid_domain(host)
        || host.parse::<std::net::Ipv4Addr>().is_ok()
        || host.ends_with(".local")
        || host.ends_with(".localhost");
    let site = Site { host, port, local };
    let schemes = if local && port != Some(443) {
        ["http", "https"]
    } else {
        ["https", "http"]
    };
    for scheme in schemes {
        let root = Url::parse(&format!("{scheme}://{address}/")).ok()?;
        let mut fallback = root.join("/favicon.ico").ok()?;
        if let Some((page, html)) = site.fetch(root, MAX_HTML) {
            let html = String::from_utf8_lossy(&html);
            for url in icon_links(&html)
                .filter_map(|href| page.join(&href.replace("&amp;", "&")).ok())
                .filter(|url| site.accepts(url))
                .take(3)
            {
                if let Some(icon) = site.icon(url) {
                    return Some(icon);
                }
            }
            fallback = page.join("/favicon.ico").ok()?;
        }
        if let Some(icon) = site.icon(fallback) {
            return Some(icon);
        }
    }
    None
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::{
        io::{BufRead, BufReader, Write},
        net::TcpListener,
    };

    #[test]
    fn reads_declared_icon_from_the_saved_local_service() {
        let listener = TcpListener::bind("127.0.0.1:0").unwrap();
        let address = listener.local_addr().unwrap();
        let server = std::thread::spawn(move || {
            let mut requests = Vec::new();
            for body in [
                r#"<link rel="icon" href="https://another-site.invalid/icon.svg"><link href="/brand.svg" rel="shortcut icon">"#,
                r#"<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><rect width="18" height="18" fill="green"/></svg>"#,
            ] {
                let (mut socket, _) = listener.accept().unwrap();
                socket
                    .set_read_timeout(Some(Duration::from_secs(2)))
                    .unwrap();
                let mut reader = BufReader::new(&socket);
                let mut first = String::new();
                reader.read_line(&mut first).unwrap();
                requests.push(first);
                loop {
                    let mut line = String::new();
                    if reader.read_line(&mut line).unwrap() == 0 || line == "\r\n" {
                        break;
                    }
                }
                write!(
                    socket,
                    "HTTP/1.1 200 OK\r\nConnection: close\r\nContent-Length: {}\r\n\r\n{body}",
                    body.len()
                )
                .unwrap();
            }
            requests
        });
        let icon = load(&address.to_string()).expect("favicon from local site");
        assert!(icon.starts_with("data:image/svg+xml;base64,"));
        let requests = server.join().unwrap();
        assert!(requests[0].starts_with("GET / "));
        assert!(requests[1].starts_with("GET /brand.svg "));
    }
}
