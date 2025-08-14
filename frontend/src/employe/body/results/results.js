import React,{useEffect,useState} from 'react';
import DetailContainerResults from "./detailContainerResults"
import axios from 'axios'
import './results.css';

const Results = () => {
    const [results,setresults]=useState([])
    const [success,setsuccess]=useState("searching")
    const [message,setmessage]=useState("")

    useEffect(() => {
        axios.post('http://localhost:8000/api/getResults', {
            matricule: localStorage.getItem('matricule'),
        }, {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        }).then(res => {
            console.log(res.data)
            setresults(res.data.notes);
            setsuccess("success");
        }).catch(err => {
            console.error(err);
            if(err.response.status === 404) {
                setmessage(err.response.data.message)
                setsuccess("error");
            }
        });
    }, []);
    

    return (
        <div className='results-container'>
        <div className='results-list-container'>
            {(results && results.length > 0) &&(
                results.map((result, index) => (
                    <DetailContainerResults
                     key={index}
                     roomid={result.room_id} 
                     note={result.score} 
                     testid={result.test_id}
                     formation={result.formation}

                     />
                ))
            )} {success === "searching" && (
                <p>searching</p>
            )}
            {success === "error" && (
                <p>{message}</p>
            )}
        </div>
        </div>
    );
}

export default Results;
