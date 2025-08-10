import axios from 'axios'

interface PostData {
    productUrl: string,
    productTitle: string,
    wowDealPrice: string
}
const URL = "http://10.0.2.2:8000/api/"


export const postData = async(data: PostData) => {
    try{
        const resposne = await axios.post(URL + "prices", data)
        console.log(resposne)
        if (resposne.status === 200) {
            return 
        } else {
            console.log("Something went wrong")
        }

    }
    catch(error) {
        console.log(error)
    }
}

export const fetchData = async(productTitle: string, setData: (data:any)=>void) => {
    try {
        const url = URL + `prices/${productTitle}`;
        console.log(url);
        const response = await axios.get(url);
        console.log(response);
        
        if (response.status === 200) {
            setData(response.data); 
        }
    } catch (error) {
        console.log(error);
    }
};