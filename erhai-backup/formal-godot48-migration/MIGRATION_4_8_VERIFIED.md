# Erhai formal project migration to Godot 4.8

- Source: `original/Erhai-Aftershore.zip`
- Target copy: `Aftershore/project`
- Engine: Godot 4.8.stable Compatibility
- Original source was not modified.

## Verification

Command:

```bash
godot --headless --path Aftershore/project -- --route-test
```

Result:

```text
ROUTES COMPLETE
```

The project config is `config_version=5` and uses `gl_compatibility`. Godot generated fresh import caches on first open; those caches are not required in the package.

## Not included in this gate

- visual acceptance of mountain, lake, sky, outline, and volumetric fog
- real two-person cycling and hand-to-handlebar contact
- Android device performance/touch/memory test
- old save migration
