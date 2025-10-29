import { useState, useEffect } from "react";
import axios from "axios";

const Comments = (props) => {
  const [comments, setComments] = useState([]);
  //console.log(`상위컴포넌트가 넘겨준 : ${props}`);
  const id = props.id;

  useEffect((props) => {
    // 전체 후기를 싹다 조회할 예정이 아님
    axios.get(`http://localhost/spring/api/comments/${id}`).then((result) => {
      console.log(result);
    });
  }, []);
  return (
    <>
      <p>후기임</p>
    </>
  );
};

export default Comments;
