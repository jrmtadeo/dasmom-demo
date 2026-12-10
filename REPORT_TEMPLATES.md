# Report templates

The Analytics and Station Reports pages can save and reuse templates built from the pages' existing report calculations and currently authorized data. The builder includes:

- Analytics Overview, Maternal Health, Vaccination Coverage, and Delivery Outcomes, with category-specific metric selection.
- Station Reports, with selectable data fields and visible station rows.
- Private templates for the owner and shared templates visible to users who can access that report type.
- Drag-and-drop document blocks for titles, subtitles, filter metadata, text, logos, and report tables.
- Block-level font family and size, text/fill colors, bold, italic, underline, alignment, and borders.
- Page background/borders and table header/border styling.
- Custom headings, column order, widths, page orientation, margins, and page numbering.
- Styled PDF output and data-focused Excel output using the current page filters and data.
- PNG/JPEG logo uploads are kept in this browser's local storage with the demo template data.

Text styling applies to the selected document block; this is a Word-like report layout editor, not a full word processor with arbitrary rich-text selection.

## Local demo behavior

In Settings → Role Permissions, configure these permissions independently:

- **Create Report Templates** (`reports.templates.create`)
- **Edit Report Templates** (`reports.templates.edit`)
- **Export Analytics Reports** (`reports.analytics.export`)
- **Export Station Reports** (`reports.station.export`)

Template creation and modification require their respective simulated permission and the existing view permission for the associated report category. A shared template is visible to demo users who can access that report type; private templates remain owner-only in the UI.

There is no separate template-view or template-share permission: template reads require the existing Analytics/Station Reports view permission, and the share setting applies only to template layout metadata. Creating or editing that setting requires the corresponding create/edit permission.

The app checks export permissions in the local demo client before generating a file. PDF/Excel files are generated in the browser. There is no backend authorization or RLS: browser-side permissions are for demonstration only and can be changed by the user.

## Local verification

1. Sign in with a demo account and open Analytics or Station Reports.
2. Open **Create Format**, add/reorder document blocks, upload a logo, save a private/shared template, select it again, and test PDF and Excel output with different reporting periods and station filters.
3. Use Settings → Role Permissions to try different simulated permissions.

The initial phase does not upload PDF templates or map PDF fields automatically. A later extension needs text/table extraction, mapping review against known report fields, OCR for scanned pages where needed, and a final document preview.
