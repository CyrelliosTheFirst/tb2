import react from "react"

function JotFind({ text, setText }) {
return (
    <form className="text-center flex">
    <input 
        value={text}
        className="jot-find input-bordered border-2 rounded-lg input-sm font-bold bg-[#000000] text-orange-300 text-center"
        placeholder="Search jot images here..."
        onChange={(e) => setText(e.target.value)}
    />
    </form>
);
} export default JotFind