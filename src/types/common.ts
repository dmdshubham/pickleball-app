export type Court = {
    court_id: number;
    name: string;
    location: {
        address: string;
        city: string;
        state: string;
        zipcode: string;
    };
    coordinates: {
        latitude: number;
        longitude: number;
    };
    number_of_courts: number;
    surface_type: string;
    open_hours: {
        start: string;
        end: string;
    };
};

export type Location = {
    latitude: number,
    longitude: number,
    latitudeDelta: number,
    longitudeDelta: number,
}