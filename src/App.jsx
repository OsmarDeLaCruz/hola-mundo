import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'

export function App(){
    return(
        <div className='App'>
            <TwitterFollowCard initialIsFollowing userName="midudev" name="Miguel Angel Duran"/>
            <TwitterFollowCard initialIsFollowing userName="midudev" name="Miguel Angel Duran"/>
        </div>
        
    )
}