# Editing Heraldry Library sources

Choose a copy and a scope before transcribing. Identify the edition or manuscript, its holding institution, and the scan or transcription actually used. Put that information in the [primary-source metadata](heraldry-primary-source-metadata.md) and summarize the editorial treatment on the reader's edition page.

## Transcription and translation

- **Diplomatic text.** Preserve the source's words, spelling, capitalization, and punctuation. State which typographic distinctions survive. For example, the 1597 Legh edition retains *haue* and *vnto*, renders long *ſ* as *s*, reflows prose, and keeps verse in lines. Record omissions such as catchwords and running heads. Keep page or folio markers at the textual break, including breaks within sentences.
- **Abbreviations.** List predictable expansions in the edition policy before applying them silently. Legh's policy expands nasal bars, as in *cõceiue* to *conceiue*. Mark an ambiguous expansion in an editorial note at its location, giving the visible form and the proposed reading.
- **Uncertainty and loss.** Use a labelled editorial note for a doubtful reading, for example `[Editor: possibly “sorts”]`, and `[illegible]` for text that cannot be read. Use `[lacuna: one leaf missing]` only when the extent is known. Identify any text supplied from another witness and cite its locator. Keep a conjecture distinguishable from letters visible in the copy.
- **Normalized text.** Label a modernized reading version and identify its source. Declare changes to spelling, punctuation, capitalization, or paragraphing. Keep historical terminology available in the diplomatic text or quote the original form in a note when a change affects interpretation. Preserve matching passage identifiers across the two versions where their boundaries agree.
- **Translations.** Credit the translator and edition, give the language, and link to the source-language text used when known. Distinguish a newly translated passage from a quotation of an earlier translation. Put an explanation of a difficult rendering in a translator's note.
- **Corrections.** Check a suspected transcription error against the named copy. Fix a copying slip in the transcription. For a change affecting meaning, record the locator, previous reading, corrected reading, evidence, and date in the edition notes. Preserve a printer's error in a diplomatic text and give any proposed emendation in a labelled editor's note. Keep editor's notes, image descriptions, and commentary distinguishable from the historical author's words.

Set transcription `status` from coverage within the declared scope. Set `verification` from the comparison actually performed. Record the checked portions for a spot check. Use `fully-checked` only after comparing the entire stated scope with the named source.

## Rights and provenance before reproducing an item

1. Identify the object to be reproduced. Record the holding institution, shelfmark or item identifier, edition or witness, stable catalogue and scan links, host, and access date in the scan record. For a crop, record its leaf or page and which scan supplied it. Keep the institutional record and credit visible on the edition page even when this site serves its own image.
2. Read the rights statement for that item and the terms to which it points. For a local scan, crop, or facsimile, retain evidence covering the intended reproduction, such as an item-level public-domain determination, a licence permitting the use, or written permission. Record the stated jurisdiction or scope, attribution, and conditions, including any conditions on cropping. A full-view reader, download button, or missing copyright page alone supplies no reuse terms.
3. Record the outcome in the existing rights tables. Use `extra.text_rights` for the text of this edition or translation, each scan's `rights` for that digitization, and `extra.illustrations.rights` when images have a separate basis. Give each assessment a `status`, `basis`, `evidence_urls`, `jurisdiction`, and review date (`checked`). Name the licence when supplied. If permission is private, retain the grant privately and put its date, scope, and a retrievable internal reference in the record without exposing correspondence.
4. If terms are unreviewed, unknown, or restrictive for the intended use, link to the provider's item and describe what remains unresolved. Mirror an item once its evidence covers the intended use and the required credit and conditions can be met. Review replacement scans separately. For an image supplied from another printing, identify the substitution by figure or passage on the edition page and credit the actual printing and scan.

## Stable locators

Keep the edition's URL and each published fragment when correcting text, recropping images, or changing a heading. Treat the complete chapter URL plus fragment as the identifier. A passage spanning leaves takes a written range and a link to its first leaf. Use lowercase ASCII IDs and assign them from the source before publication.

| Source unit | Fragment convention | Display |
| --- | --- | --- |
| Printed folio | `#fol-45v` | fol. 45v |
| Printed page | `#p-12` | p. 12 |
| Signed preliminary leaf | `#a1r` | sig. A1r |
| Numbered section | `#s1` | § 1 |
| Unnumbered unit | A fixed local label, e.g. `#tbl-1` or `#plate` in Legh | First leaf of the Table, or folded plate |
| Individual illustration | `#fig-fol-045v-lion-forked-tail-nowed` | fol. 45v plus a description of the woodcut |

If numbering restarts by volume or repeats within one chapter, qualify the new ID by volume, gathering, or occurrence and explain the printed label. For a new edition with neither page numbers nor signatures, assign editorial leaf numbers in reading order and label them as supplied. Keep published IDs when a missing leaf is later inserted.

Use the existing `folio` component with an explicit ID and display label for a page, leaf, or unnumbered unit. The `woodcut` component derives a default figure ID from the image's simple filename stem. Treat that stem as fixed once published. Pass the old ID explicitly if the file is renamed, and give each occurrence its own explicit ID if one asset appears twice on a page. Check that each citation resolves uniquely in the rendered HTML. Use the chapter permalink and fragment in citations, since resized image URLs can change after a new crop.

The [reader's citation guide](../content/heraldry/citing-library-sources.md) gives the recommended order and examples for passages, translations, and images.
