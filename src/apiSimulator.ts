import { NetworkError, DataError } from "./Errors";

// ESTABLISHING THREE INTERFACES

interface catalog {
    id: number;
    name: string;
    price: number;
}

interface productReview {
    productId: number;
    name: string;
    review: string;
}

interface salesReport {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}

//FETCH PRODUCT CATALOG
export const fetchProductCatalog = (): Promise<catalog[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve([
            { id: 1, name: "Laptop", price: 1200 },
            { id: 2, name: "Headphones", price: 200 },
        ]);
        } else {
         reject(new NetworkError("Failed to fetch product catalog"));
        }
    }, 1000);
    });
};

//FETCH PRODUCT REVIEWS
export const fetchProductReviews = (productId: number): Promise<productReview[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!Number.isInteger(productId) || productId < 1) {
                            reject(new DataError(`Invalid product ID: ${productId}`));
                            return;
                        }

                        if(Math.random() < 0.8) {
                                resolve([
                                    { 
                                    productId: productId, 
                                    name: "Laptop", 
                                    review: "This is a great product" 
                                    },
                                    
                                    { 
                                    productId: productId, 
                                    name: "Laptop", 
                                    review: "I recommend buying this" 
                                    }
                                ]);
            } else {

                reject(new NetworkError(`Failed to fetch reviews for product ID ${productId}`));
            }
        }, 1500);
    });
};

//FETCH SALES REPORT
export const fetchSalesReport = (): Promise<salesReport> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const requestSuccessful = Math.random() < 0.8;
            if(requestSuccessful) {
                    resolve({ totalSales: 500, unitsSold: 24,averagePrice: 32});
            } else {
                    reject(new NetworkError("Failed to fetch sales report"))
            }
        }, 1000);
    });
};