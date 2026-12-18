# Sample reports

Synthetic scanner output for a fictional `example-org/payments-api`, used to render the dashboard screenshot in the main README. Regenerate the dashboard data with:

```bash
python scripts/aggregate_results.py --input-dir examples/sample-reports \
  --output-file /tmp/dashboard-data.json --repo-name example-org/payments-api
python scripts/generate_dashboard.py --data-file /tmp/dashboard-data.json \
  --dashboard-dir dashboard --output-dir /tmp/dashboard
```
