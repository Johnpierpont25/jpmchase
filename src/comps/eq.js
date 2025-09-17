import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { useState } from "react";
import SBA from "./sba";
import PD from "./pd";

export default function EQ({ ans, setWaiting, setAns, setStage }) {
    let t = [];
    const [grantType, setGrantType] = useState('');
    const [submitted, setsubmitted] = useState(false);

    return(
        <>
            <h1 className="text-center">Equipment Loan Specifics</h1>
            <div className="mt-5 mb-8">
                <form onSubmit={e => {
                    e.preventDefault();

                    setAns([...ans, ...t]);
                    setWaiting(true);
                    setTimeout(() => {
                        setWaiting(false);
                        setsubmitted(true);
                    }, 2500);
                }}>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Vendor quote</label>
                        <textarea cols="30" required className="border border-gray-400" onChange={e => {
                            t[0] = e.target.value;
                        }} />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Equipment type</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[1] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Weekly'>Construction</SelectItem>
                                    <SelectItem key={2} value='Monthly'>Medical</SelectItem>
                                    <SelectItem key={3} value='Seasonal'>IT</SelectItem>
                                    <SelectItem key={4} value='Rarely'>Vehicle</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">State of equipment</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[2] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Weekly'>New</SelectItem>
                                    <SelectItem key={2} value='Monthly'>Used</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Down payment available?</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[3] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Yes'>Yes</SelectItem>
                                    <SelectItem key={2} value='No'>No</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="">
                        <label className="rc block msg bg-primary-bg text-white">Timeline to purchase</label>
                        <input type="text" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" onChange={e => {
                            t[4] = e.target.value;
                        }} />
                    </div>
                    <br />
                    {submitted &&
                        <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Will you prefer to apply for an SBA grant?</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                setWaiting(true);
                                setTimeout(() => {
                                    setWaiting(false);
                                    setGrantType(value);
                                }, 1500);
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Sba'>Yes</SelectItem>
                                    <SelectItem key={2} value='Non-Sba'>No</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>}
                    <div className="flex justify-end">
                        <button className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Next</button>
                    </div>
                </form>
                {
                    grantType === 'Sba' ?
                    <SBA ans={ans} setAns={setAns} setWaiting={setWaiting} setStage={setStage} /> :
                    grantType === 'Non-Sba' ?
                    <PD ans={ans} setAns={setAns} setWaiting={setWaiting} setStage={setStage} /> :
                    <></>
                }
            </div>
        </>
    )
}