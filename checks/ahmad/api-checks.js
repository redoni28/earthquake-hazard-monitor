/* BEGIN Ahmad Salman. */
import { loadEarthquakes, getSeverity } from '../../js/api.js';

export function runLiveChecks() {
    var ranges = ['hour', 'day', 'week', 'month'];
    for (var i = 0; i < ranges.length; i++) {
        checkRange(ranges[i]);
    }
    loadEarthquakes({ range: 'invalid' }).catch(function(error) {
        console.log(error.message);
    });
    console.log(getSeverity(2.49), getSeverity(2.5), getSeverity(4.5), getSeverity(null));
}

function checkRange(range) {
    loadEarthquakes({ range: range })
        .then(function(events) {
            console.log(range, events.length, events[0]);
        })
        .catch(function(error) {
            console.error(range, error.message);
        });
}
/* END Ahmad Salman. */
