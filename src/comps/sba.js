import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { useState } from "react";
import PD from "./pd";

export default function SBA({ ans, setAns, setWaiting, setStage }) {
    const [sbaT, setSbaT] = useState([]);
    const [params, setParams] = useState({
        prevLoan: '',
        prevBusLoan: '',
        ownInanotherBus: '',
        citizenShip: '',
        criminalBackground: '',
        prevBankruptcy: '',
        assetsForCollateral: ''
    });
    const [showPD, setShowPD] = useState(false);

    function handleChange(index, value) {
        const temp = [...sbaT];
        temp[index] = value;
        setSbaT(temp);
    }

    function finalizeSBA() {
        setWaiting(true);
        setAns([...ans, ...sbaT]);
        setTimeout(() => {
            setWaiting(false);
            setShowPD(true);
        }, 2500);
    }

    return(
        <div>
            <br />
            <hr />
            <p className="text-center text-sm py-4">
                You’ve chosen to apply for an SBA-backed loan. SBA loans may offer lower rates and longer terms, but require additional information. Please answer the following questions honestly. False statements can result in penalties under federal law.
            </p>
            <hr />
            <br />
            <>
                <p className="text-center text-sm">Prior SBA & Federal Debt</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg text-sm bg-primary-bg text-white">Has you or your business ever applied for an SBA loan?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(30, `Has you or your business ever applied for an SBA loan?: ${value}`);
                            setParams({...params, prevLoan: value});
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
                    params.prevLoan === 'Yes' &&
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Specify year and the amount in USD</label>
                        <input type="text" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Year, amount in USD"
                        onChange={e => {handleChange(31, `Year and amount: ${e.target.value}`)}}
                        />
                    </div>
                }
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-sm text-white">Do you or any business you own have an existing SBA or federal debt?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(32, `Do you or any business you own have an existing SBA or federal debt?: ${value}`);
                            setParams({...params, prevBusLoan: value});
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
                    params.prevBusLoan === 'Yes' &&
                    <div className="mb-4">
                        <label className="rc block msg text-sm bg-primary-bg text-white">Provide details: type of loan (PPP, EIDL, student loan, disaster loan, etc.), balance, status (current, delinquent, default)</label>
                        <textarea cols="30" required className="border border-gray-400"
                        onChange={e => {handleChange(33, `Loan details: ${e.target.value}`)}} />
                    </div>
                }
            </>
            <>
                <p className="text-center text-sm">Ownership & Affiliates (SBA Rule)</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg text-sm bg-primary-bg text-white">List all owners with 20% or more ownership.</label>
                    <textarea cols="30" required className="border border-gray-400"
                    onChange={e => {handleChange(34, `List all owners with 20% or more ownership: ${e.target.value}`)}} />
                </div>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white text-sm">Do you or any owner also own 20% or more in another business?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(35, `Do you or any owner also own 20% or more in another business?: ${value}`);
                            setParams({...params, ownInanotherBus: value});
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
                    params.ownInanotherBus === 'Yes' &&
                    <div className="">
                        <label className="rc block msg bg-primary-bg text-white">Provide business name, EIN, percentage ownership</label>
                        <textarea cols="30" required className="border border-gray-400"
                        onChange={e => {sbaT[6] = handleChange(36, `Provide business name, EIN, percentage ownership: ${e.target.value}`)}} />
                    </div>
                }
            </>
            <>
                <br />
                <p className="text-center text-sm">Citizenship & Residency</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white text-sm">Are all owners U.S. citizens or lawful permanent residents?</label>
                    <div className="mb-4">
                        <Select onValueChange = {value => {
                            handleChange(37, `Are all owners U.S. citizens or lawful permanent residents?: ${value}`);
                            setParams({...params, citizenShip: value});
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
                    params.citizenShip === 'No' &&
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Provide country of citizenship + visa/green card type.</label>
                        <label className="italic rc block msg bg-primary-bg text-sm text-white">(SBA loans require legal U.S. status; some categories may disqualify applicants)</label>
                        <textarea cols="30" required className="border border-gray-400"
                        onChange={e => {handleChange(38, `Provide country of citizenship + visa/green card type: ${e.target.value}`)}} />
                    </div>
                }
            </>
            <>
                <p className="text-center text-sm">Criminal Background (SBA Form 912 Equivalent)</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg text-sm bg-primary-bg text-white">Have you (or any 20%+ owner) ever been arrested, indicted, or convicted for any criminal offense (other than minor traffic violations)?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(39, `Have you (or any 20%+ owner) ever been arrested, indicted, or convicted for any criminal offense (other than minor traffic violations)?: ${value}`);
                            setParams({...params, criminalBackground: value});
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
                    params.criminalBackground === 'Yes' &&
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Provide explanation (date, charge, outcome).</label>
                        <label className="italic rc block msg bg-primary-bg text-white text-sm">(Note: Felony convictions don’t always disqualify, but disclosure is required.)</label>
                        <textarea cols="30" required className="border border-gray-400"
                        onChange={e => {handleChange(40, `Provide explanation (date, charge, outcome): ${e.target.value}`)}} />
                    </div>
                }
            </>
            <>
                <p className="text-center text-sm">Bankruptcy & Financial History</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Have you or any owner ever declared bankruptcy?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(41, `Have you or any owner ever declared bankruptcy?: ${value}`);
                            setParams({...params, prevBankruptcy: value});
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
                    params.prevBankruptcy === 'Yes' &&
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Provide year, type, outcome.</label>
                        <textarea cols="30" required className="border border-gray-400"
                        onChange={e => {handleChange(42, `Provide year, type, outcome: ${e.target.value}`)}} />
                    </div>
                }
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Have you ever defaulted on any government-backed loan?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(43, `Have you ever defaulted on any government-backed loan?: ${value}`);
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
            </>
            <>
                <p className="text-center text-sm">Personal Guarantees</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Do all 20%+ owners agree to personally guarantee the loan?</label>
                    <label className="italic rc block msg bg-primary-bg text-sm text-white">(SBA requires personal guarantees from all owners ≥20%)</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(44, `Do all 20%+ owners agree to personally guarantee the loan?: ${value}`);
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
            </>
            <>
                <p className="text-center text-sm">Collateral</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Do you have personal or business assets available for collateral?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(45, `Do you have personal or business assets available for collateral?: ${value}`);
                            setParams({...params, assetsForCollateral: value});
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
                    params.assetsForCollateral === 'Yes' &&
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white"> List type + estimated value.</label>
                        <label className="italic rc block msg bg-primary-bg text-white text-sm">(SBA requires lenders to take collateral when available, especially for loans &gt;$350K.)</label>
                        <textarea cols="30" required className="border border-gray-400 placeholder:text-sm"
                        onChange={e => {handleChange(46, `List type + estimated value: ${e.target.value}`)}} />
                    </div>
                }
            </>
            <>
                <p className="text-center text-sm">Life Insurance Requirement (Loans &gt; $350K)</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Do you currently have life insurance coverage?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(47, `Do you currently have life insurance coverage?: ${value}`);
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
            </>
            <>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Are you or any household member employed by the U.S. Government?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(48, `Are you or any household member employed by the U.S. Government?: ${value}`);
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
            </>
            <>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-sm text-white">Have you ever defaulted on a U.S. Government loan (student loan, SBA, FHA, etc.)?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(49, `Have you ever defaulted on a U.S. Government loan?: ${value}`);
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
            </>
            <>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-sm text-white">Are you subject to an indictment, criminal charges, or currently incarcerated?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(50, `Are you subject to an indictment, criminal charges, or currently incarcerated?: ${value}`);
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
            </>
            <>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Have you ever been convicted of a felony?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(51, `Have you ever been convicted of a felony?: ${value}`);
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
            </>
            {!showPD &&
                <div className="flex justify-end">
                <button 
                className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'
                onClick={finalizeSBA}
                >
                    Next
                </button>
            </div>}
            <br />
            {showPD && <PD ans={ans} setAns={setAns} setWaiting={setWaiting} setStage={setStage} />}
        </div>
    )
}
