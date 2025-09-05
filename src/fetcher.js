const BASE_URL = "https://fakestoreapi.com/products";
export const fetcher = async (url) => {
    let responseObject = { errorMessage: "", data: [] };
    try {
        const response = await fetch(BASE_URL + url);
        if (!response.ok) {
            throw new Error(`HTTP Error ${response.status}` );
        }
        const responseData = await response.json();
        responseObject.errorMessage = "";
        responseObject.data = responseData;
    } catch (error) {
        responseObject.errorMessage = error.message;
    }

    return responseObject;
}
export const getProducts = (id)=>{
    return fetcher(`/${id}`);
}

