
const TeamLeader = ({  leader}) => {

    const{image , name ,position} = leader
    return (
        <div>
               <div className="card bg-base-100 w-[340px] shadow-xl">
                <figure>
                    <img
                        className="h-[400px]"
                        src={image}
                        alt={`${name}'s image`} />
                </figure>
                <div className="card-body">
                    <h2 className="text-3xl font-bold text-blue-500">{name}</h2>
                     <p className="text-lg text-gray-500">{position}</p>                
                         
                </div>
            </div>
        </div>
    );
};

export default TeamLeader;