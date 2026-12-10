import { ADD_ITEM, CHANGE_INPUT_VALUE,  GET_RESPONSE_VALUE} from './actionType'
import axios from 'axios'

export const addInputItem = (value) => ({
  type: ADD_ITEM,
  value
})

export const changeInputValue = (value) => ({
  type: CHANGE_INPUT_VALUE,
  value
})

export const getResponseValue = (data) => ({
  type: GET_RESPONSE_VALUE,
  data
})

export const toGetResponse = (param) => async (dispatch) => {
  try {
    const endpoint = import.meta.env.VITE_TRASH_API_URL || '/trash';
    const { data } = await axios.get(endpoint, { params: param, timeout: 5000 });
    dispatch(getResponseValue(
      typeof data?.content === 'string' ? data.content : '我有点反应不过来'
    ));
  } catch {
    dispatch(getResponseValue('我有点不太明白你在说什么'));
  }
}
