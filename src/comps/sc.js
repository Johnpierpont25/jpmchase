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

export default function SC({ ans, setWaiting, setAns, setStage }) {
    const [t, setT] = useState([]);
    const [params, setParams] = useState({
        startedBusiness: ''
    });
    const [grantType, setGrantType] = useState('');
    const [submitted, setsubmitted] = useState(false);

    handleChange = (index, value) => {
        const temp = [...t];
        temp[index] = value;
        setT(temp);
    }

    return (
        <div className="">
            <h1 className="text-center">Startup costs Loan Specifics</h1>
            <div className="mt-5 mb-4">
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
                        <label className="rc block msg bg-primary-bg text-white">Have you legally formed your business?</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                handleChange(0, `have you legally formed your business?: ${value}`);
                                setParams({...params, startedBusiness: value});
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
                    {
                        params.startedBusiness === 'No' ?
                        <>                        
                            <div className="mb-6">
                                <label className="rc block msg bg-primary-bg text-white">Proposed business name</label>
                                <input type="text" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]"
                                onChange={e => {handleChange(1, `proposed business name: ${e.target.value}`)}}
                                />
                            </div>
                            <div className="mb-6">
                                <label className="rc block msg bg-primary-bg text-white">Planned launch date</label>
                                <input type="date" min={0} required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                                onChange={e => {handleChange(2, `planned launch date: ${e.target.value}`)}}
                                />
                            </div>
                            <div className="mb-6">
                                <label className="rc block msg bg-primary-bg text-white">Estimated total startup costs</label>
                                <input type="number" min={0} required className="outline-none placeholder:text-sm border border-[#555] w-[85%] rounded-[0.3rem]"
                                onChange={e => {handleChange(3, `estimated total startup costs: ${e.target.value}`)}}
                                placeholder="value in USD"
                                />
                            </div>
                        </>
                        : params.startedBusiness === 'Yes' ?
                        <>
                            <div className="mb-6">
                                <label className="rc block msg bg-primary-bg text-white">Business name</label>
                                <input type="text" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]"
                                onChange={e => {handleChange(1, `business name: ${e.target.value}`)}}
                                />
                            </div>
                            <div className="mb-6">
                                <label className="rc block msg bg-primary-bg text-white">Startup costs needed</label>
                                <input type="number" min={0} required className="outline-none placeholder:text-sm border border-[#555] w-[85%] rounded-[0.3rem]"
                                onChange={e => {handleChange(3, `startup costs needed: ${e.target.value}`)}}
                                placeholder="value in USD"
                                />
                            </div>
                        </>
                        : <></>
                    }
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Personal investment committed</label>
                        <input type="number" min={0} required className="outline-none placeholder:text-sm border border-[#555] w-[85%] rounded-[0.3rem]"
                        placeholder="value in USD"
                        onChange={e => {handleChange(4, `personal investment committed: ${e.target.value}`)}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">What will funding cover?</label>
                        <textarea cols="30" required className="border border-gray-400"
                        onChange={e => {handleChange(5, `what will funding cover: ${e.target.value}`)}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Collateral or co-signer available?</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                handleChange(6, `collateral or co-signer available?: ${value}`);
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
            </div>
            {
                grantType === 'Sba' ?
                <SBA ans={ans} setAns={setAns} setWaiting={setWaiting} setStage={setStage} /> :
                grantType === 'Non-Sba' ?
                <PD ans={ans} setAns={setAns} setWaiting={setWaiting} setStage={setStage} /> :
                <></>
            }
        </div>
    );
}