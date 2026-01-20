import axiosConfig from "./AxiosConfig"
import { baseUrl } from "./BaseURL"

export const getDataApi = async()=>{
  return await axiosConfig("get",`${baseUrl}/employeeDetails`,"")
}

export const addDataApi= async(reqBody)=>{
return await axiosConfig("post",`${baseUrl}/employeeDetails`,reqBody)
}

export const deleteDataApi = async(id)=>{
return await axiosConfig("delete",`${baseUrl}/employeeDetails/${id}`,{})
}

export const editDataApi = async(id,reqBody)=>{
return await axiosConfig("put",`${baseUrl}/employeeDetails/${id}`,reqBody)
}