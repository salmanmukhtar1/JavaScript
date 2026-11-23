let myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Promise completed successfully!");
    } else {
        reject("Something went wrong!");
    }
});

async function getPromise() {
    try {
        let result = await myPromise;
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

getPromise();