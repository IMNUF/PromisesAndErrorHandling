// CUSTOM ERROR CLASSES

// ERROR DUE TO  NETWORK RELATED PROBLEMS 
export class NetworkError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "NetworkError"; // THIS SHOWS UP IN THE CONSOLE
    }
}

// ERROR DUE TO DATA RELATED PROBLEMS 
export class DataError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "DataError";
    }
}
