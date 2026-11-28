import * as tf from '@tensorflow/tfjs-core';
import { loadLayersModel, type LayersModel } from '@tensorflow/tfjs-layers';
import '@tensorflow/tfjs-backend-webgl';
import '@tensorflow/tfjs-backend-cpu';
export async function loadImageModel(
  files: Record<string, Uint8Array>,
  backend = 'auto',
) {
  await tf.ready();
  if (backend === 'cpu') await tf.setBackend('cpu');
  else if (!(await tf.setBackend('webgl').catch(() => false))) {
    if (backend === 'webgl')
      throw Error('WebGL is unavailable. Choose Auto or CPU.');
    await tf.setBackend('cpu');
  }
  const json = JSON.parse(new TextDecoder().decode(files['model.json']));
  const specs: any[] = [],
    parts: Uint8Array[] = [];
  for (const group of json.weightsManifest || []) {
    specs.push(...group.weights);
    for (const path of group.paths) {
      if (!files[path]) throw Error('A model weight is missing.');
      parts.push(files[path]);
    }
  }
  const weights = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let offset = 0;
  for (const part of parts) {
    weights.set(part, offset);
    offset += part.length;
  }
  const result = await loadLayersModel({
    load: async () => ({
      modelTopology: json.modelTopology,
      weightSpecs: specs,
      weightData: weights.buffer,
    }),
  });
  if (result.outputs.length !== 1 || result.outputs[0].shape.at(-1) !== 5) {
    result.dispose();
    throw Error('Use a five-class NSFWJS model.');
  }
  return result;
}
export async function predictImage(
  model: LayersModel,
  canvas: HTMLCanvasElement,
) {
  const input = tf.tidy(() =>
    tf.reshape(
      tf.div(tf.cast(tf.browser.fromPixels(canvas, 3), 'float32'), 255),
      [1, 224, 224, 3],
    ),
  );
  const output = model.predict(input) as tf.Tensor;
  try {
    const values = await output.data();
    if (values.length !== 5) throw Error('Unsupported image model output.');
    return ['Drawing', 'Hentai', 'Neutral', 'Porn', 'Sexy'].map(
      (className, i) => ({ className, probability: values[i] }),
    );
  } finally {
    input.dispose();
    output.dispose();
  }
}
