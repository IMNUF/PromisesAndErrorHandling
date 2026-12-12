import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator";
import { NetworkError, DataError } from "./Errors";

// CONSOLE DISPLAY ERROR DEPENDING ON IF ITS RELATED TO NETWORK, DATA OR UNEXPECTED ERROR
function handleError(source: string, error: unknown): void {
    if (error instanceof NetworkError) {
        console.error(`[Network problem] ${source}: ${error.message}`);
    } else if (error instanceof DataError) {
        console.error(`[Data problem] ${source}: ${error.message}`);
    } else if (error instanceof Error) {
        console.error(`[Unexpected error occurred] ${source}: ${error.message}`);
    } else {
        console.error(`[Unexpected error occurred] ${source}:`, error);
    }
}

// FETCHES THE CATALOG, REVIEWS FOR EACH PRODUCT AND SALES REPORT 
function loadStoreData(): Promise<void> {
    return fetchProductCatalog()
        .then((products) => {
// DISPLAY THE PRODUCTS
            console.log("PRODUCT CATALOG");
            products.forEach((product) => {
                console.log(`  #${product.id} ${product.name} - $${product.price}`);
            });

// FETCH REVIEWS FOR EACH PRODUCT
// EACH REVIEW CALL HAS ITS OWN .CATCH SO ONE FAIL PRODUCT DOES NOT STOP THE OTHER PRODUCTS OR SALES REPORT. 

            const reviewCalls = products.map((product) =>
                fetchProductReviews(product.id)
                    .then((reviews) => {
                        console.log(`\nREVIEWS FOR ${product.name.toUpperCase()}`);
                        reviews.forEach((review) => console.log(`  "${review.review}"`));
                    })
                    .catch((error) => handleError(`Reviews for ${product.name}`, error))
            );

// THIS ALLOWS WAIT UNTIL EVERY REVIEW CALL HAS FINISHED REGARDLESS OF WHETHER IT WAS SUCCESSFUL OR NOT 
            return Promise.all(reviewCalls);
        })
        .catch((error) => handleError("Product catalog", error))

// 3. AFTER PRODUCTS AND REVIEWS, FETCH THE SALES REPORT
// THIS RUNS REGARDLESS OF CATALOG FAILURE. IT ENSURES EVERY CALL IS ATTEMPTED  
        .then(() => fetchSalesReport())
        .then((report) => {
            console.log("\nSALES REPORT");
            console.log(`  Total sales: $${report.totalSales}`);
            console.log(`  Units sold: ${report.unitsSold}`);
            console.log(`  Average price: $${report.averagePrice}`);
        })
        .catch((error) => handleError("Sales report", error))
// 4. RUNS NO MATTER WHAT HAPPENED ABOVE
        .finally(() => {
            console.log("\nAll API calls have been attempted.");
        });
}

loadStoreData();