# Compare the same SKU at two shops

[20-second walkthrough](https://wdwautomation.com/bulk-demo.mp4) · [Spreadsheet guide](https://wdwautomation.com/compare-prices-in-excel/) · [Free tracker](https://wdwautomation.com/bulk-price-tracker/)

## Try it without an account

Paste [prices.csv](prices.csv) into the tracker and select **Compare prices**. Prices and stock are illustrative. SC0915 at Pimoroni fell from £4.50 to £3.75 (16.67%) and came back into stock. The Pi Hut stayed at £4.00. Change £3.75 to £4.50 in the first listing and compare again. The restock remains. The case row has no URL, so the tracker excludes it from the two-product Apify export.

## Import the n8n workflow

Download [worker-002-n8n.json](worker-002-n8n.json) using GitHub's raw download. In a new n8n workflow choose **Import from File**. Keep the workflow inactive. Execute from **Preview without charges**. The sample represents just the two linked listings. Open **Build price and restock digest** to see one alert with both restock and drop. The manual branch always uses the sample.

## Optional scheduled checks

1. Review [Worker 002](https://apify.com/wdw_automation/wdw-price-watch) and its pricing. Two successful product checks per day for 30 days cost $0.18 in Actor fees. Baselines and unchanged readings count. Hosting and platform charges may apply separately.
2. Under **Configure live watchlist**, keep enabled false while editing. Replace products using the shape in [watchlist.json](watchlist.json). Use 1–20 supported public HTTPS listings. Give each task a unique lowercase watchlist name. Keep the same name and SKU selections between runs.
3. On **Run Worker 002 on Apify**, select a Header Auth credential. Set its name field to `Authorization` and its value to `Bearer YOUR_APIFY_TOKEN`. Keep the token in n8n credentials only. Running this HTTP node directly can incur charges.
4. Check the workflow time zone and daily schedule. Set enabled to the boolean true and publish only when ready for charges. Verify the first scheduled run in Apify for correct SKU, currency and coverage. It creates a fresh baseline. Avoid overlapping runs or scheduling the same task twice.
5. Inspect the digest in execution history. For optional messages, connect an IF node after the digest and route `{{ $json.hasChanges || $json.needsReview }}` when true to your own notification node using `{{ $json.summary }}`. Disconnect the manual example before adding real recipients. No messages are sent by default.

Review issues and capped runs before relying on coverage. An HTTP failure stops the workflow. Check Apify before retrying because a timed-out request may still have run. Configure an n8n error workflow for unattended failure notices. Unpublish to stop future checks.

## Offline validation

Run `node --test price-tracking/test.mjs` from the repository root. Tests exercise the embedded code locally without network requests.
