"use client"

import "./styles.css";

const Filtros = ({ status, setStatus, gender, setGender, nombre, setNombre, buscarNombre, setPage
}: {status: string,
    setStatus: (status: string) => void,
    gender: string,
    setGender: (gender: string) => void,
    nombre: string,
    setNombre: (nombre: string) => void,

    buscarNombre: () => void,

    setPage: (page: number) => void
}) => {

    const cambiarStatus = () => {

        setPage(1);
        if(status === "Dead"){
            setStatus("Alive");
        }else if(status === "Alive"){
            setStatus("unknown");
        }else{
            setStatus("Dead");
        }
    }

    const cambiarGender = () => {

        setPage(1);
        if(gender === "Female"){
            setGender("Male");
        }else if(gender === "Male"){
            setGender("Genderless");
        }else if(gender === "Genderless"){
            setGender("unknown");
        }else{
            setGender("Female");
        }
    }

    return(
        <div className="ContainerFiltros">
            <button
                className="FiltroBoton"
                onClick={()=>{
                    cambiarStatus();
                }}
            >
                Estado: {status}
            </button>
            <button
                className="FiltroBoton"
                onClick={()=>{
                    cambiarGender();
                }}
            >
                Género: {gender}
            </button>
            <input
                className="InputFiltro"
                placeholder="Buscar personaje"
                value={nombre}
                onChange={(e)=>{
                    setNombre(e.target.value);
                }}
                onKeyDown={(e)=>{
                    if(e.key === "Enter"){
                        buscarNombre();
                    }
                }}
            />

            <button
                className="FiltroBoton"
                onClick={()=>{
                    buscarNombre();
                }}
            >
                Buscar
            </button>

        </div>
    )
}

export default Filtros;