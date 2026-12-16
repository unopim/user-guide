---
pageClass: task-guide
pageActions: true
---

[Home](/) / [Data Transfer](./) / Import

# Import data {#import}

Import catalog and team data from a CSV, XLSX or XLS file.

<PageActions />

## Create an import {#steps-to-add-bulk-import-in-unopim}

In the admin sidebar, open **Data Transfer → Imports** and select **Create Import**.

<ImagePopup src="/assets/3.0/images/data-transfer/import-listing.png" alt="Imports list with the Create Import button" />

Enter a unique **Code** to identify the import. Choose a **Type** such as Products or Categories, then download the sample CSV for that type. [See all supported types](#what-you-can-import-in-3-0).

## Prepare your file

Use the sample column names. For translated labels, fill in the column for each language you want to import.

### Upload the file {#drag-and-drop-file-upload}

Drag your file into **File / Images** or click the upload area to select it.

For product images, use **Upload Images to set Path** to upload a folder. If your images are already in `storage/app/public/import-images/`, enter `import-images/` after the fixed prefix in **Images → Path**. Use only the file name in each row.

### Choose your settings

| Setting | What to choose |
| --- | --- |
| Action | **Create/Update** adds or updates records. **Delete** removes matching records. |
| Validation Strategy | **Stop on Errors** halts processing on errors. **Skip Errors** lets valid rows continue up to the error limit. |
| Allowed Errors | The maximum number of row errors to tolerate. The default is `10`. |
| Field Separator | For CSV files, match the separator in your file. The default is a semicolon (`;`). |

<ImagePopup src="/assets/3.0/images/data-transfer/create-import-form.png" alt="Import file and settings panels" />

### Filter records {#dynamic-import-job-filters}

Use filters to limit which records the job imports. Select **Save Import** when your settings are ready.

## Run the import

Return to **Imports** and select the play icon on your import row. Check the **Import Profile**, **File Path** and **Action Mode** before continuing.

::: warning
If the action is **Delete**, the job will remove matching records. Confirm the file and action before starting the job.
:::

Select **Import Now**. UnoPim queues the job and opens the [Job Tracker](./job-tracker).

## Track progress {#import-export-tracker}

Follow the job from **Queued** through **Validating**, **Importing** and **Indexing** to **Complete**. A check mark identifies each finished stage.

If validation fails, select **Download Full Report**. Use the row numbers and field names to correct your file before running the import again.

<ImagePopup src="/assets/3.0/images/data-transfer/import-progress.png" alt="Job Tracker showing validation errors by row" />

Review the final status, duration and counts of records created, updated or deleted. Select **Download log** for the full log.

### Job controls {#pause-resume-and-cancel-controls}

**Pause** preserves progress so you can **Resume** later, for example after peak hours. **Cancel** permanently stops the job.

If you manage the server, you can process the queue from the UnoPim project root with the following command.

```bash
php artisan queue:listen
```

## Supported import types {#what-you-can-import-in-3-0}

| Area | Import types |
|------|--------------|
| **Catalog data** | Products, Categories, Product Associations |
| **Catalog structure** | Attributes, Attribute Options, Attribute Groups, Attribute Families, Category Fields, Association Types |
| **Store setup** | Locales, Channels, Currencies |
| **Team** | Roles, Users |

<ImagePopup src="/assets/3.0/images/data-transfer/import-types.png" alt="Available import types in UnoPim 3.0" />
