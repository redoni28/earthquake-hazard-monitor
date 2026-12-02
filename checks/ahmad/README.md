# API handoff

Import `loadEarthquakes` and `getSeverity` from `js/api.js`. Call `loadEarthquakes({ range: 'day' })` and use `.then()` to receive the array or `.catch()` to display the error. Accepted ranges: hour, day, week, month. All magnitudes are returned; filtering and sorting belong to Dren.

`sample-data.js` exports `sampleEvents` (fictional data) for teammates. Missing numeric values are null; missing coordinates are both null. Time remains epoch milliseconds. GeoJSON coordinates are longitude, latitude, depth.

## Checks

Local Node tests with simulated fetch responses passed for all four range URL constructions, coordinate order, zero values, missing fields, skipped invalid records, empty results, malformed response, HTTP 503, network rejection, invalid JSON, unsupported range and severity boundaries. Live requests and GitHub Pages integration have not been verified.

After deployment, open the browser console on the project page and run:

```javascript
import('./checks/ahmad/api-checks.js').then(function(module) {
    module.runLiveChecks();
});
```

Check the four range results and the expected invalid-range error. To demonstrate network failure, enable Offline in browser DevTools and run again after the module has loaded. Restore the network afterwards.

Review the implementation and confirm course AI-use rules before claiming authorship. The authorship markers are provided for review according to the assigned file convention.
