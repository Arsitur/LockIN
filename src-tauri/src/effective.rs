use crate::model::*;
use chrono::Local;
use std::collections::BTreeSet;
pub fn site_rules(state: &AppState) -> Vec<SiteRule> {
    let mut rules = Vec::new();
    for s in state
        .sessions
        .iter()
        .chain(state.session.iter())
        .filter(|s| s.ends_at > timestamp())
    {
        rules.extend(s.site_rules.clone().unwrap_or_else(|| {
            s.domains
                .iter()
                .map(|d| SiteRule {
                    domain: d.clone(),
                    paths: vec![],
                    exceptions: vec![],
                })
                .collect()
        }));
    }
    for schedule in state
        .schedules
        .iter()
        .filter(|s| schedule_active(s, Local::now()))
    {
        rules.extend(
            scheduled_sites(state, schedule)
                .into_iter()
                .map(SiteRule::from),
        );
    }
    rules
}
pub fn keyword_policies(state: &AppState) -> Vec<KeywordPolicy> {
    let mut policies = Vec::new();
    for s in state
        .sessions
        .iter()
        .chain(state.session.iter())
        .filter(|s| s.ends_at > timestamp())
    {
        policies.extend(s.keyword_policies.clone().unwrap_or_else(|| {
            if s.blocked_keywords.is_empty() {
                vec![]
            } else {
                vec![KeywordPolicy {
                    options: RuleOptions::default(),
                    words: s.blocked_keywords.clone(),
                }]
            }
        }));
    }
    for schedule in state
        .schedules
        .iter()
        .filter(|s| schedule_active(s, Local::now()))
    {
        for id in schedule_categories(state, schedule) {
            let p = state.policy(&id);
            if p.keyword_filter_enabled {
                policies.push(KeywordPolicy {
                    options: p
                        .rule_options
                        .unwrap_or_else(|| state.settings.rule_defaults.clone()),
                    words: p.blocked_keywords,
                });
            }
        }
    }
    policies
}
pub fn fingerprint(state: &AppState) -> String {
    let sites: BTreeSet<_> = site_rules(state)
        .iter()
        .map(|r| serde_json::to_string(&(&r.domain, &r.paths, &r.exceptions)).unwrap())
        .collect();
    let keywords: BTreeSet<_> = keyword_policies(state)
        .iter()
        .flat_map(|p| {
            p.words
                .iter()
                .map(|w| {
                    serde_json::to_string(&(
                        w.trim().to_lowercase(),
                        &p.options.keyword_match,
                        &p.options.keyword_scope,
                    ))
                    .unwrap()
                })
                .collect::<Vec<_>>()
        })
        .collect();
    let text = format!(
        "sites\n{}\nkeywords\n{}",
        sites.into_iter().collect::<Vec<_>>().join("\n"),
        keywords.into_iter().collect::<Vec<_>>().join("\n")
    );
    let hash = text.bytes().fold(2166136261u32, |hash, b| {
        (hash ^ (b as u32)).wrapping_mul(16777619)
    });
    format!("{hash:08x}")
}
