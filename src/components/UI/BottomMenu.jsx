export function Ui({personExperience, success, quota}){
    return(
        <div className="interface-container">
            <div className="personinfo-container">{personExperience}
            </div>
            <div className="successQuota-container">
                {success}/{quota}
            </div>
        </div>
    )
}