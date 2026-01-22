"use client";

import { Box, Text, TextArea as RadixTextArea } from "@radix-ui/themes";

interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
}

export function TextArea({ value, onChange }: TextAreaProps) {
  return (
    <Box>
      <Text as="label" htmlFor="shared-text" size="2" weight="medium" mb="2">
        Shared Text
      </Text>
      <RadixTextArea
        id="shared-text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type or paste text here to share across devices..."
        className="mt-2 min-h-[200px] w-full"
        size="3"
      />
    </Box>
  );
}
