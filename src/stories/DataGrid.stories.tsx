import type { Meta, StoryObj } from "@storybook/react";
import DataGrid from "../DataGrid";

const meta: Meta<typeof DataGrid> = {
  title: "Components/DataGrid",
  component: DataGrid,
};

export default meta;

export const Default: StoryObj<typeof DataGrid> = {
  name: "Default Grid",
};

export const LargeDataset: StoryObj<typeof DataGrid> = {
  name: "50,000 Rows",
};

export const KeyboardNavigation: StoryObj<typeof DataGrid> = {
  name: "Keyboard Navigation",
  parameters: {
    docs: {
      description: {
        story:
          "Use Arrow Up and Arrow Down keys to move the active row selection.",
      },
    },
  },
};
