import { Component } from "react";

import { FaArrowRightLong } from "react-icons/fa6";
import { IoHomeSharp } from "react-icons/io5";
import { FaBoxes } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
import { FaCalendarAlt } from "react-icons/fa";
import { IoMdWarning } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa";
import { FaAngleUp } from "react-icons/fa";

import Sidebar from "../SidebarComponent/Sidebar";

import './Moves.css'
class Moves extends Component {
    state = { list: [], showMoreDetails: null, showInventoryDetails: null }

    componentDidMount() {
        this.getList()
    }
    getList = async () => {
        try {
            const res = await fetch("https://apis2.ccbp.in/packers-and-movers/packers-and-movers-details")
            const data = await res.json()
            const newList = data.Customer_Estimate_Flow.map(eachItem => ({
                request: eachItem.estimate_id,
                totalItems: eachItem.total_items,
                propertySize: eachItem.property_size,
                distance: eachItem.distance,
                dateCreated: eachItem.date_created,
                // From Address //
                fromFirstName: eachItem.from_address.firstName,
                fromAddress: eachItem.from_address.fromAddress,
                fromCity: eachItem.from_address.fromCity,
                fromLocality: eachItem.from_address.fromLocality,
                fromState: eachItem.from_address.fromState,
                fromLastName: eachItem.from_address.lastName,
                fromPincode: eachItem.from_address.pincode,
                // To Address //
                toFirstName: eachItem.to_address.firstName,
                toLastName: eachItem.to_address.lastName,
                toAddress: eachItem.to_address.toAddress,
                toCity: eachItem.to_address.toCity,
                toLocality: eachItem.to_address.toLocality,
                toState: eachItem.to_address.toState,
                toPincode: eachItem.to_address.pincode,
                //items info 
                inventory: eachItem.items?.inventory || []

            }))
            this.setState({ list: newList })
        } catch (err) {
            console.log(err)
        }
    }

    toggleDetails = (requestId) => {
        this.setState(prevState => ({
            showMoreDetails: prevState.showMoreDetails === requestId ? null : requestId
        }))
    }
    toggleInventoryDetails = (id) => {
        this.setState(prevState => ({
            showInventoryDetails: prevState.showInventoryDetails === id ? null : id
        }))
    }

    render() {
        const { list, showMoreDetails, showInventoryDetails } = this.state
        console.log(list)
        return (
            <div className="move-bg">
                <Sidebar/>
                <div className="move-container">
                {list.map(eachItem => (
                    <div className="move-div" key={eachItem.request}>
                        <div className="from-to-req-div">
                            <div className="from-detail-div">
                                <h1 className="from-head">From</h1>
                                <p className="from-add-pera">{eachItem.fromAddress}</p>
                            </div>
                            <div className="arrow-div">
                                <FaArrowRightLong className="arrow-icon" />
                            </div>
                            <div className="to-detail-div">
                                <h1 className="from-head">To</h1>
                                <p className="from-add-pera">{eachItem.toAddress}</p>
                            </div>
                            <div className="req-div">
                                <h1 className="from-head">Request#</h1>
                                <p className="req-pera">{eachItem.request}</p>
                            </div>
                        </div>
                        <div className="details-div">
                            <h1 className="bhk"> <IoHomeSharp className="icon" /> {eachItem.propertySize}</h1>
                            <h1 className="bhk"> <FaBoxes className="icon" />{eachItem.totalItems}</h1>
                            <h1 className="bhk"><FaMapLocationDot className="icon" />  {eachItem.distance}</h1>
                            <h1 className="bhk"><FaCalendarAlt className="icon" />{eachItem.dateCreated}</h1>
                            <div className="check-box-div">
                                <input type="checkbox" id={eachItem.request} className="box" />
                                <label htmlFor={eachItem.request} className="checkbox">Is flexible</label>
                            </div>
                            <div className="btn-div">
                                <button className="more-btn"
                                    onClick={() => this.toggleDetails(eachItem.request)}
                                >{showMoreDetails === eachItem.request ?
                                    "Hide move details" : "View move details"
                                    }</button>
                                <button className="quotes-btn">Quotes Awaiting</button>
                            </div>
                        </div>
                        <div className="disclaimer-div">
                            <h1 className="disclaimer-head"> <IoMdWarning className="disclaimer-icon" />Disclaimer:
                                <span className="disclaimer-pera">Please update yiur move befour two days of shifting</span>
                            </h1>

                        </div>

                        {/* Additional Information Part */}
                        {showMoreDetails === eachItem.request && (
                            <div className="additional-information-div">
                                <div className="from-to-req-div">
                                    <h1 className="from-head">Additional Information</h1>
                                    <button className="edit-info">Edit Aditional Info</button>
                                </div>
                                <p className="text-data-pera">Text Data</p>
                                <div className="from-to-req-div">
                                    <h1 className="from-head">Home Details</h1>
                                    <button className="edit-info">Edit Home Details</button>
                                </div>
                                <div className="existing-home-info-div">
                                    <h1 className="existing-home-info-head">Existing House Details</h1>
                                    <div className="from-to-req-div">
                                        <div className="existing-home-info-sub-div">
                                            <h1 className="from-head">Floo NO.</h1>
                                            <p className="from-add-pera">11</p>
                                        </div>
                                        <div className="existing-home-info-sub-div">
                                            <h1 className="from-head">Elevator Avalable.</h1>
                                            <p className="from-add-pera">Yes</p>
                                        </div>
                                        <div className="existing-home-info-sub-div">
                                            <h1 className="from-head">Distance from Elevator / Staircase to truck</h1>
                                            <p className="from-add-pera">11 meates</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="existing-home-info-div">
                                    <h1 className="existing-home-info-head">Existing House Details</h1>
                                    <div className="from-to-req-div">
                                        <div className="existing-home-info-sub-div">
                                            <h1 className="from-head">Floo NO.</h1>
                                            <p className="from-add-pera">11</p>
                                        </div>
                                        <div className="existing-home-info-sub-div">
                                            <h1 className="from-head">Elevator Avalable.</h1>
                                            <p className="from-add-pera">Yes</p>
                                        </div>
                                        <div className="existing-home-info-sub-div">
                                            <h1 className="from-head">Distance from Elevator / Staircase to truck</h1>
                                            <p className="from-add-pera">11 meates</p>
                                        </div>
                                    </div>
                                </div>

                                {/* inventory Details */}
                                {eachItem.inventory.length > 0 && (
                                    <div className="inventory-div" >

                                        {eachItem.inventory.map((item, index) => (
                                            <div key={item.id || index}>
                                                <div className="inventary-div">
                                                    <h1 className="inventary-head">
                                                        {item.displayName}
                                                        <span className="inventory-len">{item.category.length}</span>
                                                    </h1>
                                                    <button
                                                        className="show-inventory-btn"
                                                        onClick={() => this.toggleInventoryDetails(item.id || index)}
                                                    >
                                                        {showInventoryDetails === (item.id || index) ? (
                                                            <FaAngleUp className="inventory-icon" />
                                                        ) : (
                                                            <FaAngleDown className="inventory-icon" />
                                                        )}
                                                    </button>
                                                </div>

                                                {showInventoryDetails === (item.id || index) && (
                                                    <div className="showInventoryDetails-div">
                                                        <p className="category-name">{item.category[0].displayName}</p>

                                                        {item.category[0].items.map((categoryItem, catIdx) => (
                                                            <div key={categoryItem.id || catIdx}>
                                                                <p className="categoryItem-name">{categoryItem.displayName}</p>

                                                                {categoryItem.type && categoryItem.type.length > 0 && (
                                                                    <ul className="ul">
                                                                        {categoryItem.type.map((typeOption, typeIdx) => (
                                                                            <li className="li" key={typeOption.id || typeIdx}>
                                                                                {typeOption.option}
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}

                                    </div>
                                )}
                            </div>
                        )}
                        <hr className="hr" />
                    </div>
                ))}
</div>
            </div>
        )
    }
}
export default Moves