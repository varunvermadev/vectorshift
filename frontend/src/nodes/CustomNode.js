import { MdInput } from "react-icons/md";
import { LuLightbulb, LuMinimize2 } from "react-icons/lu";
import { IoIosSettings } from "react-icons/io";
import { RxCrossCircled } from "react-icons/rx";
import { useEffect, useRef, useState } from "react";
import { useStore } from "../store";

const isValidNodeName = (nodeName) => {
  return nodeName.trim().length >= 3 && nodeName.trim().length <= 50;
};

export const CustomNode = ({ children, className }) => {
  return (
    <div className="w-[200px] border border-black p-3 relative flex flex-col gap-2 rounded-lg">
      <div className={className}>{children}</div>
    </div>
  );
};

const Header = ({ nodeType }) => {
  return (
    <header>
      <nav className="p-2 bg-indigo-50 flex justify-between items-center rounded-lg">
        <div className="flex justify-center gap-1 items-center">
          <MdInput />
          <span>{nodeType}</span>
        </div>
        <div className="flex items-center justify-center">
          <ActionButton Icon={<LuMinimize2 />} />
          <ActionButton Icon={<IoIosSettings />} />
          <ActionButton Icon={<RxCrossCircled />} />
        </div>
      </nav>
      <p></p>
    </header>
  );
};

const TypeDropdown = ({ selectedType, handleSelectedType, options }) => {
  return (
    <div className="flex flex-col gap-0.5 relative">
      <label
        htmlFor="typeDropdown"
        className="font-bold text-xs text-gray-500 py-0.5"
      >
        Type
      </label>
      <select
        id="typeDropdown"
        value={selectedType}
        onChange={handleSelectedType}
        className="text-sm outline-none border border-gray-500 px-1  rounded py-0.5"
      >
        {options.map((option) => (
          <option
            key={option}
            className="px-1 "
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
      <p className="px-2 rounded py-0.5 font-bold absolute bg-indigo-100 right-0 top-0 text-indigo-700 text-xs">
        Dropdown
      </p>
    </div>
  );
};

const NodeSuggestion = ({ message }) => {
  return (
    <div className="px-2 w-full py-1 text-indigo-700 bg-indigo-50 rounded-lg border border-indigo-700 grid grid-cols-[20px_auto] grid-rows-1 items-center gap-1  ">
      <LuLightbulb size={16} />
      <p className="text-xs">
        <strong> Suggestion:</strong> <span>{message}</span>
      </p>
    </div>
  );
};

const ActionButton = ({ Icon }) => {
  return (
    <button className="hover:bg-indigo-100 transition p-1 rounded-full">
      {Icon}
    </button>
  );
};

const NodeName = ({ id, nodeName, setNodeName }) => {
  const saveNodeName = useStore((state) => state.saveNodeName);
  const nameRef = useRef(null);
  const [currName, setCurrName] = useState(nodeName);
  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = isValidNodeName(currName);
    if (!isValid) {
      setCurrName(nodeName);
    } else {
      setNodeName(currName);
      saveNodeName(id, currName);
    }
    nameRef.current.blur();
  };

  useEffect(() => {
    saveNodeName(id, nodeName);
    console.log("Saving node name:", nodeName);
  }, [nodeName, saveNodeName, id]);

  return (
    <>
      <form
        onSubmit={handleSubmit}
        id="inputNameForm"
      ></form>
      <input
        ref={nameRef}
        form="inputNameForm"
        className={
          "transition  outline-none bg-indigo-50 text-center text-sm cursor-pointer hover:text-indigo-700 rounded py-1 px-2 " +
          (isValidNodeName(currName) ?
            " focus:border-indigo-700 focus:border "
          : "border   border-rose-700 bg-rose-50 ")
        }
        type="text"
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />
      {!isValidNodeName(currName) && (
        <p className="text-sm px-2 py-1 bg-rose-50 text-rose-700 rounded-lg border border-rose-700">
          Name must be between 3 and 50 characters long and can contain letters,
          numbers and underscores. Name must start with a letter or underscore.
        </p>
      )}
    </>
  );
};

const InputTypeText = ({ label, value, onChange }) => {
  return (
    <div className="flex flex-col gap-0.5 relative">
      <label
        htmlFor="typeText"
        className="font-bold text-xs text-gray-500 py-0.5"
      >
        {label}
      </label>
      <textarea
        id="typeText"
        value={value}
        onChange={onChange}
        style={{ fieldSizing: "content", maxHeight: "100px" }}
        className="text-sm resize-y outline-none border border-gray-500 px-1  rounded py-0.5"
      ></textarea>
      <p className="px-2 rounded py-0.5 font-bold absolute bg-indigo-100 right-0 top-0 text-indigo-700 text-xs">
        Text
      </p>
    </div>
  );
};

CustomNode.InputTypeText = InputTypeText;
CustomNode.TypeDropdown = TypeDropdown;
CustomNode.NodeSuggestion = NodeSuggestion;
CustomNode.NodeName = NodeName;
CustomNode.Header = Header;
