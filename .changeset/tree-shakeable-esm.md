---
"@kojidev-io/nirma-ui": patch
---

ESM builds are split per component, so bundlers now drop the components you do not import (a `Button`-only import goes from about 46 KB to under 2 KB gzipped).
