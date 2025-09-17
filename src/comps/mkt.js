import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";

export default function MKT({ ans, setWaiting, setAns, setStage }) {
    let t = [];

    return (
        <div className="">
            <h1 className="text-center">Marketing Loan Specifics</h1>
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
                        <label className="rc block msg bg-primary-bg text-white">Estimated budget for marketing ($)</label>
                        <input type="number" min={0} required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        onChange={e => {t[0] = e.target.value}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Type</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[1] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Weekly'>Digital Ads</SelectItem>
                                    <SelectItem key={2} value='Monthly'>Prints</SelectItem>
                                    <SelectItem key={3} value='Quarterly'>PR</SelectItem>
                                    <SelectItem key={4} value='Seasonal'>Others</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Campaign duration</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[2] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='1 - 3 months'>1 - 3 months</SelectItem>
                                    <SelectItem key={2} value='4 - 6 months'>4 - 6 months</SelectItem>
                                    <SelectItem key={3} value='7 - 12 months'>7 - 12 months</SelectItem>
                                    <SelectItem key={4} value='Ongoing'>Ongoing</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Expected outcome</label>
                        <input type="text" className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Increase sales, launch new product, etc"
                        onChange={e => {t[3] = e.target.value}}
                        />
                    </div>
                    <div className="flex justify-end">
                        <button className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Next</button>
                    </div>
                </form>
            </div>
        </div>
    );
}