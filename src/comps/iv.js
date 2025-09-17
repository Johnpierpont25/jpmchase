import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";

export default function IV({ ans, setWaiting, setAns, setStage }) {
    let t = [];

    return (
        <div className="">
            <h1 className="text-center">Inventory Loan Specifics</h1>
            <div className="mt-5 mb-8">
                <form onSubmit={e => {
                    e.preventDefault();

                    setAns([...ans, ...t]);
                    setWaiting(true);
                    setTimeout(() => {
                        setWaiting(false);
                        setStage(5);
                    }, 2500);
                }}>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Estimated cost ($)</label>
                        <input type="number" required min={0} className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        onChange={e => {t[0] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Type of inventory</label>
                        <input type="text" className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        onChange={e => {t[1] = e.target.value}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Restock frequency</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[2] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Weekly'>Weekly</SelectItem>
                                    <SelectItem key={2} value='Monthly'>Monthly</SelectItem>
                                    <SelectItem key={3} value='Quarterly'>Quarterly</SelectItem>
                                    <SelectItem key={4} value='Seasonal'>Seasonal</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Sell-through cycle</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[3] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='0 - 31 days'>0 - 31 days</SelectItem>
                                    <SelectItem key={2} value='31 - 60 days'>31 - 60 days</SelectItem>
                                    <SelectItem key={3} value='61 - 90 days'>61 - 90 days</SelectItem>
                                    <SelectItem key={4} value='91 days'>91 days</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Do you carry excess/unsold inventory?</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[4] = value;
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
                    <div className="flex justify-end">
                        <button className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Next</button>
                    </div>
                </form>
            </div>
        </div>
    );
}