import { Component } from "react";

class Choice extends Component{
    render(){
        const {label} = this.props
        return(
            <h1>{label ? `обраний стікер ${label}` : 'обери стікер'}</h1>
        )
    }
}
export default Choice