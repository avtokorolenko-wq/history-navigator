# Forma experiment — Mikhailov shop

This is a first technical blockout using the Forma-Pipe language from `forma-3d`.

## Run

From this directory:

```bash
npx -y forma-3d --version
npx -y forma-3d eval mikhailov.forma --strict --scene \
  --out mikhailov-forma.glb \
  --render mikhailov-forma.png \
  --draw mikhailov-forma.svg
```

If the installed CLI reports that `--scene` is not accepted in this position, stop and report the exact help output; do not guess at flags.

## Important limitations

- Dimensions are provisional metres, not surveyed measurements.
- The model tests Forma's geometry, boolean openings, repeated components, materials, multi-part scene export, PNG preview and SVG blueprint.
- The model is not yet a historically accurate reconstruction.
- The source photograph remains authoritative. AI-restored/colorized imagery is only a visual aid.
- Do not deploy this experiment to the live History Navigator site until the GLB and preview have been inspected and approved.

