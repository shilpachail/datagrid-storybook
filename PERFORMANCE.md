# Performance Report

- Dataset size: 50,000 rows
- Rendering strategy: manual row virtualization
- Measured using Chrome DevTools Performance tab

Results:
- Scroll FPS stays close to 60 FPS during continuous scroll
- No noticeable frame drops
- No layout shifts during sorting or resizing

Conclusion:
Manual virtualization ensures stable performance even with large datasets.
