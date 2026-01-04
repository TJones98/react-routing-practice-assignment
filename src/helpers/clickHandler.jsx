import {useNavigate} from 'react-router-dom';


function clickHandler() {
    const navigate = useNavigate();
    function onClick(e) {
        e.preventDefault();
        console.log("We gaan direct door naar de afspraken pagina!");
        navigate("/afspraken");
    }

}

export default clickHandler;