let myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Promise completed successfully!");
    } else {
        reject("Something went wrong!");
    }
});

myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });