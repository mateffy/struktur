

import { TypeTable } from 'fumadocs-ui/components/type-table';
import { Callout } from 'fumadocs-ui/components/callout';
import { Tabs, Tab } from 'fumadocs-ui/components/tabs';

Synopsis [#synopsis]

```bash
struktur [extract] [options]
```

`extract` is the default command — `struktur --input file.pdf ...` and `struktur extract --input file.pdf ...` are equivalent.

Input options (exactly one required) [#input-options-exactly-one-required]

<TypeTable
  type={{
  input: {
    description: 'Read from a file path. MIME type auto-detected from magic bytes and file extension.',
    type: 'string',
    required: false,
  },
  stdin: {
    description: 'Read from stdin. Auto-detects artifact JSON or raw text. Auto-detected when piped with no other input flag.',
    type: 'boolean',
    required: false,
  },
  text: {
    description: 'Use inline text as input.',
    type: 'string',
    required: false,
  },
  'artifact-file': {
    description: 'Read pre-built artifact JSON from file path or HTTP(S) URL.',
    type: 'string',
    required: false,
  },
  'artifact-json': {
    description: 'Inline artifact JSON string.',
    type: 'string',
    required: false,
  },
}}
/>

Schema options (exactly one required) [#schema-options-exactly-one-required]

<TypeTable
  type={{
  schema: {
    description: 'JSON Schema file path or HTTP(S) URL.',
    type: 'string',
    required: false,
  },
  'schema-json': {
    description: 'Inline JSON Schema string.',
    type: 'string',
    required: false,
  },
  fields: {
    description: 'Fields shorthand — comma-separated field definitions. See Fields reference.',
    type: 'string',
    required: false,
  },
}}
/>

<Callout type="info">
  `--fields` is the quickest way to define a schema without writing JSON. See [--fields reference](/docs/cli/fields) for the full syntax.
</Callout>

Model [#model]

<TypeTable
  type={{
  model: {
    description: 'Model spec in provider/model format, or a stored alias.',
    type: 'string',
    default: 'configured default',
    required: false,
  },
}}
/>

Supported providers: `openai`, `anthropic`, `google`, `cerebras`, `opencode`, `openrouter`, `ollama`.

OpenRouter routing [#openrouter-routing]

OpenRouter model names accept two kinds of suffix:

| Suffix        | Effect                                                          |
| ------------- | --------------------------------------------------------------- |
| `:nitro`      | Route to the fastest available provider (OpenRouter-native)     |
| `:floor`      | Route to the cheapest available provider (OpenRouter-native)    |
| `:free`       | Restrict to free-tier endpoints (OpenRouter-native)             |
| `#<provider>` | Pin to a specific upstream inference provider, e.g. `#cerebras` |

```bash
# Pin to a specific upstream provider
--model "openrouter/anthropic/claude-3.5-sonnet#cerebras"

# Prefer the fastest provider — often roughly halves wall-clock time
--model "openrouter/deepseek/deepseek-v4.1-flash:nitro"
```

Routing variants are stripped before capability lookups such as vision support, so a variant resolves to its base model.

Parsing options [#parsing-options]

These flags control how `--input` files are parsed before extraction.

<TypeTable
  type={{
  'no-parse': {
    description: 'Skip custom parsers; use only built-in text/image/artifact-JSON detection. Ignores any parsers configured via config parsers add.',
    type: 'boolean',
    default: 'false',
    required: false,
  },
  mime: {
    description: 'Override MIME type detection. Useful when extension is missing or wrong.',
    type: 'string',
    required: false,
  },
  parser: {
    description: 'Use this npm package as parser for the detected MIME type, overriding any configured parser.',
    type: 'string',
    required: false,
  },
}}
/>

Image options (PDF inputs) [#image-options-pdf-inputs]

<TypeTable
  type={{
  images: {
    description: 'Extract embedded images from PDFs and include them in the artifact.',
    type: 'boolean',
    default: 'false',
    required: false,
  },
  screenshots: {
    description: 'Render each PDF page as a screenshot image.',
    type: 'boolean',
    default: 'false',
    required: false,
  },
}}
/>

<Callout type="info">
  For custom screenshot dimensions, use `struktur parse --screenshots --screenshot-scale <num>` and pipe the artifact to `struktur extract --artifact-file -`.
</Callout>

Image overview [#image-overview]

When `--images` is set, the PDF parser also composes a single **image overview** — a labelled contact sheet of all extracted images, with each thumbnail captioned by its virtual path. It is added to the artifact as one extra generated image.

The overview gives a vision model the whole visual context of a document for the cost of one image, so it can decide *which* images are worth viewing in detail instead of reading them all. It counts as a single image toward `--max-images`, and `--prefill-images` always considers it first.

Label thumbnails are scaled to a \~220px longest edge (120px floor) and the sheet is capped at a 1500px longest edge, so large documents produce several numbered overview sheets. Byte-identical images (recurring logos, letterheads) and images under 40px in either dimension are filtered out before compositing. Disable compositing with `struktur parse --no-image-overview`.

Strategy [#strategy]

<TypeTable
  type={{
  strategy: {
    description: 'Strategy name.',
    type: 'string',
    default: 'simple',
    required: false,
  },
  'chunk-size': {
    description: 'Token budget per batch.',
    type: 'number',
    default: '10000',
    required: false,
  },
  'max-images': {
    description: 'Maximum images per batch for chunked strategies. Images are dropped from the payload once the budget is reached, keeping batch requests under provider size limits.',
    type: 'number',
    default: '5',
    required: false,
  },
  strict: {
    description: 'Enforce required-field validation on every step, not just the final one. Useful for single-chunk inputs where partial data is never expected.',
    type: 'boolean',
    default: 'false',
    required: false,
  },
}}
/>

Strategy names: `simple`, `parallel`, `sequential`, `parallelAutoMerge`, `sequentialAutoMerge`, `doublePass`, `doublePassAutoMerge`, `agent` (default).

Agent strategy options [#agent-strategy-options]

When using `--strategy agent`, these additional options are available:

| Option               | Description                                                                                                                                                                              | Default       |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `--max-steps`        | Maximum tool calls per iteration                                                                                                                                                         | 50            |
| `--max-iterations`   | Number of iteration loops                                                                                                                                                                | 1             |
| `--instructions`     | Additional instructions appended to the strategy prompt                                                                                                                                  | —             |
| `--reasoning-effort` | Reasoning effort for thinking models: `low` \| `medium` \| `high`                                                                                                                        | model default |
| `--prefill`          | Pre-load up to this many tokens of document text as synthetic `read` calls before the agent starts. Accepts `300k`, `1.5m` and `300_000`.                                                | — (off)       |
| `--prefill-images`   | Maximum images to pre-load alongside `--prefill`, image overviews first                                                                                                                  | 1             |
| `--max-image-views`  | Maximum single images the agent may open with `view_image`. Image overviews do not count. Further calls are refused with a note, so the agent assigns the rest from the overview labels. | unlimited     |
| `--images-output`    | Write the extracted image map (virtual path → base64) to this file                                                                                                                       | —             |

Context prefill [#context-prefill]

The agent normally spends its first steps reading `/artifact.json` and viewing the image overview. Prefill hands it that context up front, as completed `read` and `view_image` tool calls, so it can start extracting immediately:

```bash
# Pre-load up to 300k tokens of text and the image overview
struktur extract --input ./expose.pdf --schema ./schema.json \
  --prefill 300k

# Also load the three largest other images
struktur extract --input ./expose.pdf --schema ./schema.json \
  --prefill 300k --prefill-images 4
```

The prefill block is deterministic, so the same document always produces the same bytes and providers can prompt-cache the prefix. Prefilling text is cheap and safe; prefilling images is not — a single page image can be several megabytes of base64, which is why the default stops after the overview and the total payload is byte-capped.

Output [#output]

<TypeTable
  type={{
  output: {
    description: 'Write JSON to file or stdout (-).',
    type: 'string',
    default: '- (stdout)',
    required: false,
  },
  format: {
    description: 'Output mode. `text` (default) renders the interactive TUI progress display. `json` suppresses the TUI and emits NDJSON events on stderr — this is the mode the PHP SDK and other programmatic consumers use. `debug` emits verbose debug NDJSON.',
    type: 'string',
    default: 'text',
    required: false,
  },
  debug: {
    description: 'Enable verbose JSON debug logging to stderr. Shows model resolution, artifact loading, schema details, and per-step LLM events. Legacy alias for `--format debug`.',
    type: 'boolean',
    default: 'false',
    required: false,
  },
}}
/>

Progress [#progress]

When stderr is a TTY, a progress bar is shown:

```
◈ ▰▰▰▰▰▱▱▱▱▱ 50% | batch 2/5
```

The bar is suppressed in non-interactive mode (piped stderr).

To consume progress, tool calls, and reasoning programmatically instead, run with `--format json` and read the NDJSON events from stderr. See [Events & Observability](/docs/sdk/events) for the event contract.

Examples [#examples]

<Tabs items={['Fields shorthand', 'PDF input', 'PDF with images', 'Screenshots', 'Inline schema', 'Stdin', 'Parallel strategy', 'MIME override', 'Custom parser', 'Schema from URL', 'Debug mode']}>
  <Tab value="Fields shorthand">
    ```bash
    echo "Invoice #1042 from Acme Corp. Total: $2,400.00." | \
      struktur --stdin -f "invoice_number, vendor, total:number" \
      --model openai/gpt-4o-mini
    ```
  </Tab>

  <Tab value="PDF input">
    ```bash
    struktur --input invoice.pdf \
      --fields "invoice_number, vendor, total:number" \
      --model openai/gpt-4o-mini
    ```
  </Tab>

  <Tab value="PDF with images">
    ```bash
    struktur --input invoice.pdf --images \
      --schema invoice-schema.json \
      --model openai/gpt-4o
    ```
  </Tab>

  <Tab value="Screenshots">
    ```bash
    # Use parse for custom screenshot settings, then pipe to extract
    struktur parse --input slides.pdf --screenshots --screenshot-scale 2 | \
      struktur --artifact-file - \
      --fields "title, slide_count:integer" \
      --model openai/gpt-4o
    ```
  </Tab>

  <Tab value="Inline schema">
    ```bash
    struktur --input report.txt \
      --schema-json '{"type":"object","properties":{"summary":{"type":"string"}},"required":["summary"],"additionalProperties":false}' \
      --model openai/gpt-4o-mini
    ```
  </Tab>

  <Tab value="Stdin">
    ```bash
    cat document.md | struktur --stdin --schema schema.json --model anthropic/claude-3-5-haiku-20241022
    ```
  </Tab>

  <Tab value="Parallel strategy">
    ```bash
    struktur --input large.md --schema schema.json --model openai/gpt-4o \
      --strategy parallel --output result.json
    ```
  </Tab>

  <Tab value="MIME override">
    ```bash
    struktur --input data.bin --mime application/pdf \
      --fields "title, author" --model openai/gpt-4o-mini
    ```
  </Tab>

  <Tab value="Custom parser">
    ```bash
    struktur --input report.docx --parser @myorg/docx-parser \
      --fields "title, summary" --model openai/gpt-4o-mini
    ```
  </Tab>

  <Tab value="Schema from URL">
    ```bash
    struktur --input data.txt --schema https://myserver.com/schemas/invoice.json --model openai/gpt-4o-mini
    ```
  </Tab>

  <Tab value="Debug mode">
    ```bash
    struktur --input doc.pdf --fields "title" --model openai/gpt-4o-mini --debug
    ```
  </Tab>
</Tabs>

See also [#see-also]

* [--fields reference](/docs/cli/fields) — fields shorthand syntax and examples
* [parse](/docs/cli/parse) — convert files to artifact JSON for inspection
* [config](/docs/cli/config) — provider and model management
* [Document Parsing](/docs/explanation/document-parsing) — how file parsing works
* [Strategies](/docs/explanation/strategies) — strategy reference
