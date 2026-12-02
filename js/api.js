/* BEGIN Ahmad Salman. */
function numberOrNull(value) {
    if (typeof value === 'number' && isFinite(value)) {
        return value;
    }
    return null;
}

export function getSeverity(magnitude) {
    if (numberOrNull(magnitude) === null) {
        return 'unknown';
    }
    if (magnitude < 2.5) {
        return 'mild';
    }
    if (magnitude < 4.5) {
        return 'moderate';
    }
    return 'severe';
}

export function loadEarthquakes(options) {
    var range = options && options.range;
    if (range !== 'hour' && range !== 'day' && range !== 'week' && range !== 'month') {
        return Promise.reject(new Error('Invalid earthquake time range.'));
    }

    var url = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_' + range + '.geojson';

    return fetch(url)
        .catch(function() {
            throw new Error('Could not connect to USGS. Check your connection.');
        })
        .then(function(response) {
            if (!response.ok) {
                throw new Error('USGS request failed: HTTP ' + response.status);
            }
            return response.json().catch(function() {
                throw new Error('USGS returned invalid JSON.');
            });
        })
        .then(function(data) {
            if (!data || data.type !== 'FeatureCollection' || !Array.isArray(data.features)) {
                throw new Error('Unexpected USGS data format.');
            }

            var events = [];
            for (var i = 0; i < data.features.length; i++) {
                var feature = data.features[i];
                if (!feature || !feature.properties || typeof feature.id !== 'string' || !feature.id.trim()) {
                    continue;
                }

                var properties = feature.properties;
                var time = numberOrNull(properties.time);
                if (time === null || Math.abs(time) > 8640000000000000) {
                    continue;
                }

                var coordinates = [];
                if (feature.geometry && feature.geometry.type === 'Point' && Array.isArray(feature.geometry.coordinates)) {
                    coordinates = feature.geometry.coordinates;
                }
                var longitude = numberOrNull(coordinates[0]);
                var latitude = numberOrNull(coordinates[1]);
                var depth = numberOrNull(coordinates[2]);

                if (longitude === null || longitude < -180 || longitude > 180 || latitude === null || latitude < -90 || latitude > 90) {
                    longitude = null;
                    latitude = null;
                }

                var place = properties.place;
                if (typeof place !== 'string' || !place.trim()) {
                    place = 'Unknown location';
                    if (latitude !== null && longitude !== null) {
                        place = latitude + ', ' + longitude;
                    }
                }

                var eventUrl = null;
                if (typeof properties.url === 'string' && properties.url.indexOf('https://earthquake.usgs.gov/earthquakes/eventpage/') === 0) {
                    eventUrl = properties.url;
                }

                events.push({
                    id: feature.id,
                    magnitude: numberOrNull(properties.mag),
                    place: place,
                    time: time,
                    depthKm: depth,
                    latitude: latitude,
                    longitude: longitude,
                    url: eventUrl
                });
            }
            return events;
        });
}
/* END Ahmad Salman. */
