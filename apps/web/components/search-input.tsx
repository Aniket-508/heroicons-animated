import { useRef, useState } from "react";
import { useHotkeys } from "react-hotkeys-hook";

import { HoverIcon } from "@/components/hover-icon";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

type SearchInputProps = {
  searchValue: string;
  setSearchValue: (value: string) => void;
  resultCount?: number;
  totalCount?: number;
};

const SearchInput = ({
  searchValue,
  setSearchValue,
  resultCount,
  totalCount,
}: SearchInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const blurInput = () => {
    inputRef.current?.blur();
  };

  useHotkeys(
    "mod+K",
    () => {
      focusInput();
    },
    {
      preventDefault: true,
      enabled: true,
      enableOnFormTags: true,
      enableOnContentEditable: true,
    }
  );

  useHotkeys(
    "escape",
    () => {
      setSearchValue("");
      blurInput();
    },
    {
      preventDefault: true,
      enableOnFormTags: true,
      enableOnContentEditable: true,
    }
  );

  const showResultCount =
    searchValue.length > 0 &&
    resultCount !== undefined &&
    totalCount !== undefined;

  return (
    <InputGroup className="bg-card h-10">
      <InputGroupAddon>
        <HoverIcon
          className="size-4"
          name="magnifying-glass"
          playing={focused}
        />
      </InputGroupAddon>
      <InputGroupInput
        aria-label="Search icons"
        // No browser clear button, as in the Pro library's search.
        className="[&::-webkit-search-cancel-button]:appearance-none"
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        type="search"
        onBlur={() => setFocused(false)}
        onChange={(e) => setSearchValue(e.target.value)}
        onFocus={() => setFocused(true)}
        placeholder="Search icons..."
        ref={inputRef}
        spellCheck="false"
        value={searchValue}
      />
      <InputGroupAddon align="inline-end">
        {showResultCount ? (
          <InputGroupText className="font-mono">
            {resultCount}/{totalCount}
          </InputGroupText>
        ) : (
          <Kbd>⌘K</Kbd>
        )}
      </InputGroupAddon>
    </InputGroup>
  );
};

export { SearchInput };
