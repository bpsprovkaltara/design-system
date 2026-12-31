# Form containers — modal, drawer or kelola page

Where a form opens and how wide it is, for every app that uses the BPS Kaltara
design system. Decide this before writing the form, and name the choice in the
plan or pull request.

| Word used by the team | Component |
|---|---|
| Modal | `FormDialog` (or `Dialog`) |
| Drawer | `FormSheet` (or `Sheet`), from the right. `Drawer` in this package is a panel from the bottom of a phone screen; do not use it for desktop forms. |
| Kelola page | A route of the record itself, such as `/proyek/[id]`, with its details and related lists |

## Choose the container

Go down the list and stop at the first match.

1. **Yes or no, with at most a reason:** `ConfirmDialog`.
2. **One value of a row or card already on screen, or a quick-add row in a
   table:** edit it in place.
3. **Kelola page**, if any of these is true:
   - more than 15 fields
   - more than one step, or tabs
   - a table or list with its own search, filters or dialogs
   - another form has to open on top of it
   - people must read other data on the page while they fill it in
4. **Drawer:** 7 to 15 fields, or rows the user can add.
5. **Modal:** 1 to 6 fields. On a phone-only screen, open it from the bottom
   (`Sheet side="bottom"`).

How to count: every input a user can fill counts, including optional and
conditional ones. A start and end date are two. Read-only text is zero. Picking
from a list, with or without search, is one, however many items are ticked. A
modal that only picks people or records uses size M.

Two rules go above the count:

- **One record, one form.** Create and edit of the same record use the same
  container and size, taken from the larger of the two, on every page where they
  open. Reuse the component instead of writing a second form.
- **Never open a form from a form.** Only `ConfirmDialog` may sit on top.

The dark overlay hides the page behind a drawer as much as behind a modal, so a
drawer is not a way to keep other data in view. Put that data inside the form, or
use a page.

## Size

Width follows the number of fields. These are the only form widths.

| Size | Fields | `className` | Width from 1024px | Layout |
|---|---|---|---|---|
| Modal S | 1–3 | `sm:max-w-md` | 448px | One column |
| Modal M | 4–6 | `sm:max-w-lg` (default of `FormDialog`) | 512px | One column; two short fields may share a row |
| Drawer M | 7–10 | `sm:max-w-xl lg:max-w-xl` | 576px | One column; short fields may share a row |
| Drawer L | 11–15, or rows the user can add | `sm:max-w-xl lg:max-w-2xl` (default of `FormSheet`) | 672px | Titled groups; short fields share a row |
| Kelola page | More than 15 | None | Page width | Titled groups |

- **Always write the `sm:` prefix.** `max-w-2xl` alone does nothing on a desktop,
  because the component's own `sm:max-w-lg` still wins, and it removes the side
  margin on a phone.
- **Short fields** are dates, numbers, codes and statuses. Names, descriptions,
  and selects that show a name take the full row. Below 640px everything is one
  column (`grid-cols-1 sm:grid-cols-2`).
- **Cramped means one size up,** never smaller text or tighter spacing. Keep
  `space-y-4` between fields.
- **From 7 fields, group them** under short headings of 3 to 6 fields, required
  ones first. Optional ones may sit under a closed "Detail lain".
- **Check at 1366×768:** a modal's fields and buttons should be visible without
  scrolling. If they are not, use a drawer even when the count says modal. Set
  `max-h-[85vh] overflow-y-auto` on a plain `Dialog`; `FormDialog` has it.
- **A drawer keeps its buttons in `footer`,** so they stay visible while the
  fields scroll.

## Do not lose what was typed

A click outside or Esc closes a modal and a drawer alike, so neither protects a
form that people fill in often. Ask before discarding changes:

```tsx
<FormSheet
  title="Tambah kegiatan"
  open={open}
  onOpenChange={(next) => {
    if (!next && formState.isDirty) return setAskDiscard(true)
    setOpen(next)
  }}
>
  {/* fields */}
</FormSheet>
<ConfirmDialog
  open={askDiscard}
  onOpenChange={setAskDiscard}
  title="Buang isian?"
  description="Isian yang belum disimpan akan hilang."
  confirmLabel="Buang"
  variant="destructive"
  showReason={false}
  onConfirm={() => setOpen(false)}
/>
```

After a successful save, call `setOpen(false)` directly.

## Examples

| Form | Fields | Container |
|---|---|---|
| Reset a password | 1 | Modal S |
| Add a document with title, tags, file, link and description | 5 | Modal M |
| Add an activity with its plan, dates and target | 9 | Drawer M |
| Add an employee | 13 | Drawer L |
| Manage a team's members, with search, filters and role changes | A table with its own dialogs | Kelola page |

## Asking a coding agent for a form

Name the record, the fields and the page. The agent counts the fields, picks the
container and size here, and says which one it used. If a request names a
container that breaks these rules, the agent says so before building it.
