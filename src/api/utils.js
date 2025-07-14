import axios from "axios"
// import { ImGift } from "react-icons/im"

// save or update usere in db
export const seveUserinDb = async user =>{
    const {data}= await axios.post(`${import.meta.env.VITE_SERVER_URL}/user`,user)


    console.log(data)
}


// ulpode image in imgbb
 

export const imageUpload = async (imageData) => {
  const imageFormData = new FormData();
  imageFormData.append('image', imageData);

  try {
    const { data } = await axios.post(
      `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`,
      imageFormData
    );

    console.log(data);
    return data?.data?.display_url;
  } catch (error) {
    console.error('Image upload failed:', error);
    return null;
  }
};

