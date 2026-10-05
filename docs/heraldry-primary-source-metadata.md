# Heraldry primary-source metadata

Version 1, defined 2026-10-05.

This is the authoring scheme for primary sources in `content/heraldry/`.
It covers manuscripts, printed treatises, systematic works, and rolls or
armorials, including bibliographic entries awaiting transcription. The Todoist
task also mentions Iron Arachne; links to its concepts belong in the metadata,
while this specification lives with this site's heraldry collection.

## Record boundaries

- **Work:** the historical intellectual work, shared by all its versions.
- **Edition or witness:** the particular printing, manuscript, or modern
  translation used. A manuscript witness is a particular surviving copy.
- **Source page:** this site's presentation of that edition or witness in a
  particular language, with its own transcription and editorial history.
- **Scan:** a digitized copy, with its own institution, identifier, URL, and
  reproduction terms. Multiple scans can represent the same edition.

Keep one Markdown page per edition/witness and language. Two translations of
the same work are separate pages; two scans of the same edition normally are
entries on the same page. An excerpt records its scope rather than implying
that the complete work has been transcribed. Volumes of one edition can share
a page and use separate scan entries; give them separate pages when their
transcription or editorial treatment needs separate tracking.

Use Zola's existing TOML front matter. Custom fields live under `[extra]`.
The sample in `docs/templates/heraldry-primary-source.md` demonstrates the
scheme using information already recorded for the Latin Bartolus page. It is
an authoring example, not a completed provenance or rights review.

## Required fields

All fields in this table are required for new version 1 primary-source pages,
except the two explicitly conditional language-role fields. An unknown value
must be recorded as described below, rather than guessed. Strings must be
nonempty; arrays may be empty where explicitly allowed.

| Field | Type | Meaning and rules |
| --- | --- | --- |
| `title` | string | Site page title; distinguish language and edition when needed. |
| `description` | string | Short summary of the source and what is available here. |
| `extra.metadata_version` | integer | `1`. |
| `extra.source_type` | string | `primary`; retains the existing distinction from `parallel` and `note`. |
| `extra.work_id` | string | Stable lowercase ASCII identifier, e.g. `tractatus-de-insigniis-et-armis`. |
| `extra.work` | string | Work's display title; preserve the established title, including non-Latin scripts. |
| `extra.work_author` | string | Display attribution; use `Anonymous` only when known to be anonymous, otherwise `Unknown`. Explain uncertain attributions in notes. |
| `extra.work_date` | string | Composition date as a display value, allowing `ca. 1355`, a range, or `Unknown`. This is not the site's publication date. |
| `extra.work_kind` | string | One of the controlled values below. |
| `extra.traditions` | string array | Historical traditions covered, as lowercase identifiers. `[]` means not yet established. |
| `extra.edition_id` | string | Stable edition/witness identifier, e.g. `hauptmann-1883`. Unique within the work. |
| `extra.edition` | string | Short display citation, retained for the current library table. |
| `extra.edition_citation` | string | Full bibliographic citation or manuscript description, including known edition, volume, publication, or shelfmark details. Mark unresolved details in notes. |
| `extra.edition_date` | string | Date of this edition/witness, allowing approximate dates, ranges, or `Unknown`. A modern translation's date belongs here. |
| `extra.language` | string | Display name of the language of the text on this page. |
| `extra.lang_code` | string | Language tag, e.g. `la`, `de`, `en`; `und` if undetermined. |
| `extra.is_original` | boolean | Whether this text is in a language of composition. Does not imply an autograph, earliest edition, or unedited text. Omit only if genuinely undetermined and explain in notes. |
| `extra.sort_key` | string | `<work_id>-<three-digit-order>-<edition_id>-<lang_code>`; all pages for a work must stay adjacent in lexical order. |
| `extra.text_role` | string | `original-language` or `translation`; omit only if undetermined and explain in notes. |
| `extra.scope` | string | Exactly what is presented: whole work, volume, chapters, folios, or sections. |
| `extra.metadata_notes` | string | Attribution, dating, provenance, and other unresolved questions; use `None` only if none are known. |
| `extra.scans` | table array | Digitized copies described below; `[]` when none has been identified. Explain the gap in `metadata_notes`. |
| `extra.text_rights` | table | Rights of the edition/translation's text, described below. |
| `extra.transcription` | table | Availability, checking, and editorial treatment, described below. |
| `extra.illustrations` | table | Historical illustrations and their availability here, described below. |
| `extra.related_concepts` | table array | Links to relevant concepts; `[]` until mapped. Each link must have a rationale and source locator. |

`is_original` and `text_role` must agree when known. A modern translation of a
historical work remains `source_type = "primary"`, with its translator,
edition date, rights, and changes credited separately.

### Classification

`work_kind` is one of `treatise`, `systematic-work`, `roll-of-arms`, `armorial`,
`legal-record`, `other`, or `unknown`. Explain `other` in `metadata_notes`.
These describe the work, not the physical format: a treatise can survive in
both manuscript and printed form. Record `extra.witness_kind` as `manuscript`,
`print`, `digital`, or `unknown` when useful for future navigation.

`traditions` is an extensible vocabulary. Start with `western`, `english`,
`scottish`, `french`, `german`, and `japanese` when applicable; add other
traditions as sources require. Use the tradition addressed by the work,
independently of its language or printing location. Do not infer `german`
from a German translation. Add new terms consistently across the collection.

### Scans and institutions

Each `[[extra.scans]]` entry requires:

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Stable identifier unique on this source page. |
| `institution` | string | Holding institution, or `Unknown`; distinguish it from the scan host. |
| `host` | string | Service supplying the digitization, or `Unknown`. |
| `url` | string | Stable reader or scan URL. |
| `accessed` | date | Date this link and its source metadata were checked, as unquoted `YYYY-MM-DD`. |
| `notes` | string | Copy/volume identification, missing leaves, scan quality, or provenance gaps; `None` when none are known. |
| `rights` | table | Terms for this digitization, using the rights structure below. |

Optional strings: `catalogue_url`, `identifier` (shelfmark/accession),
`volume`, `download_url`, `iiif_manifest_url`, and `local_path` (relative to
the repository, if a copy is retained). Omit unknown optional fields. Link to
the institution's item record when available; a hosting service is not
automatically the owner or holding institution.

When adding scans, remove the template's `scans = []` before adding array
tables. This structural example uses a placeholder URL, not a real source:

```toml
[[extra.scans]]
id = "copy-1"
institution = "Unknown"
host = "Unknown"
url = "https://example.org/replace-with-verified-item"
accessed = 2026-10-05
notes = "Replace the URL and date, and establish the holding institution."

[extra.scans.rights]
status = "unreviewed"
basis = "Digitization terms have not been assessed."
evidence_urls = []
jurisdiction = "Unknown"
```

Repeat the scan table and its rights table for each copy. The nested rights
table belongs to the scan immediately above it. The same array-table syntax
applies to related concepts; remove `related_concepts = []` before adding
`[[extra.related_concepts]]` entries.

### Rights records

`[extra.text_rights]`, `[extra.scans.rights]`, and optional
`[extra.illustrations.rights]` use the same structure:

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | string | `unreviewed`, `public-domain`, `licensed`, `permission-granted`, `restricted`, or `unknown`. |
| `basis` | string | Explanation of the assessment or the unanswered question. |
| `evidence_urls` | string array | Item rights statement, license, permission record, or supporting evidence; `[]` when not established. |
| `jurisdiction` | string | Jurisdiction to which the assessment applies, or `Unknown`. |
| `checked` | date | Required after review; omit for `unreviewed`. |

Optional `license` is the stated license name or identifier. Keep textual
rights, modern translations/annotations, digitization terms, and separately
sourced images distinct. Do not inherit the repository's license as evidence
for a historical edition or modern translation. This scheme records an
assessment and evidence; it does not supply a legal conclusion. Rights research
belongs to the source-acquisition tasks.

### Transcription and editorial treatment

`[extra.transcription]` requires:

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | string | `not-started`, `in-progress`, `complete`, or `unknown`; completeness applies to `scope`. |
| `verification` | string | `unreviewed`, `spot-checked`, or `fully-checked` against the stated source. Completion alone does not mean proofread. |
| `method` | string | `manual`, `ocr`, `imported`, `mixed`, or `unknown`. |
| `source_basis` | string | Scan IDs, edition/page references, an external transcription, or `Unknown`. State what was actually used. |
| `policy` | string | Spelling, punctuation, normalization, omissions, corrections, and treatment of notes. |
| `notes` | string | Remaining work and editorial interventions, or `None`. |

Optional `checked` is the date of the latest transcription check. Optional
`completed_scope` is a string describing finished sections when `in-progress`.
Optional `[[extra.contributors]]` entries require `name` and `role` strings;
roles are `editor`, `translator`, `transcriber`, `proofreader`, or `annotator`.
Name people only when their contribution is established. Modern editorial
additions must be distinguishable from the historical author's text.

### Illustrations

`[extra.illustrations]` requires `presence` (`yes`, `no`, `unknown`),
`status` (`not-started`, `partial`, `complete`, `not-applicable`, `unknown`),
and a `notes` string. Presence describes the source edition; status describes
the illustrations reproduced here within `scope`. A scan link alone does
not mean its images have been reproduced on this site. Record separate image
rights when needed, and explain differences from a scan's terms.

### Concepts and other relationships

Each `[[extra.related_concepts]]` entry requires string fields `concept`
(stable identifier), `label`, `url`, `locator` (source chapter/page/folio/section),
and `note` (why the passage is relevant). Use existing concept URLs; omit the
entry until a real destination exists. A historical rule is evidence to
interpret, not automatically a rule implemented by Iron Arachne.

Optional `extra.related_pages` is an array of Zola content paths to related
source pages. Optional `extra.translation_of` is a content path to the
original-language source page actually used; omit it if that relationship is
not established. Shared `work_id` alone does not establish textual dependence.

## Parallel views and notes

Parallel pages remain `source_type = "parallel"` and
`template = "parallel.html"`. Require `metadata_version`, `work_id`, `work`,
`work_author`, `work_date`, `sort_key`, `languages`, `left`, and `right` under
`extra`, alongside the usual `title` and `description`. `left` and `right`
are existing Zola content paths for primary pages with the same `work_id`.
Each underlying page supplies its own edition, language, and provenance.
Do not duplicate rights or transcription status on a derived view.

The current parallel template aligns numbered sections of Bartolus. New
sources need matching, verified segment boundaries before using that view;
shared work identity alone is insufficient.

Notes and essays remain `source_type = "note"`; primary-source fields do not
apply to them.

## Adoption and checks

This task defines the scheme. It does not change public pages or templates.
Existing pages without `metadata_version` are legacy records, not completed
version 1 records. Their current fields continue to render as before. The
current landing page groups by `work` and sorts by `sort_key`, so all versions
of a work must retain identical work display metadata. A later template change
can group by `work_id` instead.

When adopting the scheme:

1. Assign stable work and edition IDs. Do not change public URLs or existing
   section anchors merely to match the identifiers.
2. Copy established bibliographic facts, and document unresolved gaps. The
   Bartolus English introduction says `ca. 1350`, while its metadata says
   `ca. 1355`; reconcile that date through source research before migration.
3. Check institutions, scan URLs, and separate text/image rights evidence.
4. Assess transcription coverage and verification independently. Record the
   English page's stated corrections and newly translated index in its
   editorial policy, rather than presenting it as an unchanged 1994 text.
5. Confirm valid TOML, enum values, nonempty required strings, unique scan IDs,
   resolving content paths, and consistent metadata across a shared work or
   edition. `work_id` and `edition_id` use `[a-z0-9]+(-[a-z0-9]+)*`.
6. Confirm bibliographic coverage, transcription status, illustration status,
   and related links describe what readers can actually access. A catalogue-only
   page must not claim to contain the source text.

Unknown optional values are omitted. Required unknown strings use `Unknown`;
controlled values use their documented `unknown` or `unreviewed` state. Empty
arrays mean no entries have been established, not proof that none exist.
TOML has no null value. Reserve Zola's top-level `date` for site publication;
historical dates stay in `work_date` and `edition_date`.

The later citation task will define passage and image citation formats. This
scheme preserves source locators and stable identifiers so those formats can
be added without changing the record boundaries.
