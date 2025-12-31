import { useState } from "react" //hugs

export function TwitterFollowCard({userName, name, initialIsFollowing}) {

    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
    //const isFollowing = state[0]
    //const setIsFollowing = state[1]

    const imgSrc = `https://unavatar.io/x/${userName}`
    const addAt = (userName) => `@${userName}`
    const text = isFollowing ? "Siguiendo" : "Seguir"
    const buttonClasName = isFollowing ? "tw-followCard-btn is-following" : "tw-followCard-btn"
    const changeClick = () =>{
        setIsFollowing(!isFollowing)
    }
    return(
        <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img 
                    className='tw-followCard-img'
                    alt="Avatar" 
                    src={imgSrc} />

                <div className='tw-followCard-div'>
                    <strong>{name}</strong>
                    <span className='tw-followCard-span'>{addAt(userName)}</span>
                </div>
            </header>
            
            <aside>
                <button className={buttonClasName} onClick={changeClick}>
                    {text}
                </button>
            </aside>
        </article>
    )
}