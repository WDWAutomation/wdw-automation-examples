# WDW Automation examples

Try five procurement and retail workflows with Node.js 20 or later. No package installation is required.

## Start offline

[Compare prices and restocks by SKU](price-tracking/) with a sample CSV, a 20-second walkthrough and an importable n8n workflow. Preview without credentials, then optionally schedule Worker 002.

Run `node run.mjs package` to see why an ordering system should check the exact distributor SKU and packaging together. The example deliberately puts the reel first. It returns the selected cut tape code and stops on missing or ambiguous matches. It uses illustrative records. Map your own data to the two fields before reusing this function.

Run `node --test test.mjs` for offline checks. Each preview prints the input that would be sent.

| Preview | What to review | Listed rate per 1,000 successful results |
| --- | --- | --- |
| `node run.mjs 001` | [UK tender deadlines](https://wdwautomation.com/wdw-uk-tenders/) with an HR support keyword | $10 per 1,000 matches |
| `node run.mjs 002` | [Pico restock](https://wdwautomation.com/wdw-price-watch/) for SC0915 | $3 per 1,000 checks |
| `node run.mjs 003` | [LM35 limits](https://wdwautomation.com/wdw-datasheet-ranges/) by variant | $2 per 1,000 ranges |
| `node run.mjs 004` | [INA219 ordering codes](https://wdwautomation.com/wdw-part-cross-reference/) | $2 per 1,000 SKU matches |
| `node run.mjs 006` | [Six-part supplier comparison](https://wdwautomation.com/wdw-supplier-shortlist/) with the sample catalog | $5 per 1,000 suppliers |

## Optional live run

Review the corresponding JSON file and current Apify pricing. Set APIFY_TOKEN in your local environment. Never paste a token into an input file or commit it. Only use public sources you have permission to check.

Adding `--live` starts one potentially billable run. For example, `node run.mjs 002 --live` returns dataset rows. Repeat with the same watchlist to compare readings. Baseline and unchanged successful checks can be billed. Review Apify run history after timeouts before retrying. Use a new watchlist when changing products.

The spreadsheet and silent examples are available at [WDW Automation](https://wdwautomation.com/resources/).

## n8n packaging example

Import check-packaging-n8n.json as an inactive workflow. Run the manual trigger with its fictional sample order. Expect Matched. In Sample order, change only the requested packaging from cut tape to reel and run again. Expect Review required. Replace the sample node with your own records only after mapping sku, packaging and options. The code nodes were tested offline. The workflow has no external calls and has not been tested in a hosted n8n account.
