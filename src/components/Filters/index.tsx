"use client";

/*
 * Filter panel beside the offers and the "All filters" dialog with the same
 * groups. On a narrow screen only the button of the dialog is shown, so the
 * dialog has to offer every group of the panel.
 *
 * Categories, technologies, salary, seniority and work mode start expanded,
 * because a closed group reads as an empty one. Locations and companies start
 * closed to keep the panel close to the length of the list, and open by
 * themselves when their filter is set from the menu or the address.
 */
import { useEffect, useState, type ReactNode } from "react";
import {
  Box,
  Button,
  Checkbox,
  Collapse,
  Group,
  Input,
  Modal,
  RangeSlider,
  ScrollArea,
  Space,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconAdjustments,
  IconChevronRight,
  IconChevronUp,
  IconX,
} from "@tabler/icons-react";

import {
  useJobOffers,
  type ListFilter,
  type SearchFilters,
} from "@/providers/JobOffersContext";
import {
  getCategories,
  getCities,
  getCompanies,
  getSeniorities,
  getTechnologies,
  getWorkModes,
  type FilterOption,
} from "@/services/jobOffersService";

import s from "./styles.module.scss";

const MAX_SALARY = 50000;

type ListGroup = {
  filter: ListFilter;
  title: string;
  options: FilterOption[];
  scrolls?: boolean;
  startsClosed?: boolean;
};

const categories: ListGroup = {
  filter: "categories",
  title: "Categories",
  options: getCategories(),
  scrolls: true,
};

const technologies: ListGroup = {
  filter: "technologies",
  title: "Technologies",
  options: getTechnologies(),
  scrolls: true,
};

const seniority: ListGroup = {
  filter: "seniorities",
  title: "Seniority",
  options: getSeniorities(),
};

const workMode: ListGroup = {
  filter: "workModes",
  title: "Work mode",
  options: getWorkModes(),
};

const locations: ListGroup = {
  filter: "cities",
  title: "Locations",
  options: getCities(),
  startsClosed: true,
};

const companies: ListGroup = {
  filter: "companies",
  title: "Companies",
  options: getCompanies(),
  scrolls: true,
  startsClosed: true,
};

const dialogGroups = [
  categories,
  technologies,
  seniority,
  workMode,
  locations,
  companies,
];

function OptionList({ filter, options }: ListGroup) {
  const { filters, setFilters } = useJobOffers();
  const chosen = filters[filter];

  const toggle = (name: string) =>
    setFilters({
      [filter]: chosen.includes(name)
        ? chosen.filter((current) => current !== name)
        : [...chosen, name],
    });

  return (
    <Box className={s.groupList}>
      {options.map((option) => (
        <Checkbox
          key={option.id}
          label={option.label}
          value={option.name}
          checked={chosen.includes(option.name)}
          onChange={() => toggle(option.name)}
        />
      ))}
    </Box>
  );
}

function PanelGroup({
  filter,
  title,
  startsClosed = false,
  children,
}: {
  filter: keyof SearchFilters;
  title: string;
  startsClosed?: boolean;
  children: ReactNode;
}) {
  const { hasFilter, clearFilter } = useJobOffers();
  const [opened, { open, toggle }] = useDisclosure(!startsClosed);
  const active = hasFilter(filter);
  const name = title.toLowerCase();

  useEffect(() => {
    if (active) open();
  }, [active]);

  return (
    <div className={s.group}>
      <header className={s.groupHeader}>
        <div className={s.groupLeft}>
          <h2 className={s.groupTitle}>{title}</h2>
          {active && (
            <Button
              color="red"
              size="compact-xs"
              variant="outline"
              aria-label={`Clear ${name} filters`}
              onClick={() => clearFilter(filter)}
            >
              <IconX size={14} />
            </Button>
          )}
        </div>
        <div className={s.groupButtons}>
          <Button
            size="compact-sm"
            variant="transparent"
            className={s.groupButton}
            aria-label={`Toggle ${name} filters`}
            aria-expanded={opened}
            onClick={toggle}
          >
            <IconChevronUp
              className={`${s.groupToggleIcon} ${opened ? s.groupToggleIconOpened : ""}`}
            />
          </Button>
        </div>
      </header>
      <Collapse in={opened}>
        <div className={s.groupContent}>{children}</div>
      </Collapse>
    </div>
  );
}

function ListPanelGroup({ group }: { group: ListGroup }) {
  const list = <OptionList {...group} />;

  return (
    <PanelGroup
      filter={group.filter}
      title={group.title}
      startsClosed={group.startsClosed}
    >
      {group.scrolls ? (
        <ScrollArea h={300} offsetScrollbars>
          {list}
        </ScrollArea>
      ) : (
        list
      )}
    </PanelGroup>
  );
}

export default function Filters() {
  const {
    filters: {
      salary: { from, to },
    },
    setFilters,
    hasFilters,
    clearFilters,
  } = useJobOffers();

  const [filtersOpened, { open: openFilters, close: closeFilters }] =
    useDisclosure(false);
  const [salaryFrom, setSalaryFrom] = useState(from || 0);
  const [salaryTo, setSalaryTo] = useState(to || MAX_SALARY);

  useEffect(() => {
    setSalaryFrom(from || 0);
    setSalaryTo(to || MAX_SALARY);
  }, [from, to]);

  const applySalaryFilter = () => {
    setFilters({ salary: { from: salaryFrom, to: salaryTo } });
    closeFilters();
  };

  const salaryFields = (
    <>
      <Group grow>
        <Input.Wrapper label="From" size="xs">
          <Input
            size="xs"
            value={salaryFrom}
            onChange={(event) =>
              setSalaryFrom(Number(event.currentTarget.value))
            }
          />
        </Input.Wrapper>
        <Input.Wrapper label="To" size="xs">
          <Input
            size="xs"
            value={salaryTo}
            onChange={(event) => setSalaryTo(Number(event.currentTarget.value))}
          />
        </Input.Wrapper>
      </Group>
      <Space h="sm" />
      <RangeSlider
        thumbFromLabel="Minimum salary"
        thumbToLabel="Maximum salary"
        value={[salaryFrom, salaryTo]}
        onChange={(range) => {
          setSalaryFrom(range[0]);
          setSalaryTo(range[1]);
        }}
        min={0}
        max={MAX_SALARY}
      />
      <Space h="sm" />
      <Button onClick={applySalaryFilter}>Apply</Button>
    </>
  );

  return (
    <>
      <Modal
        opened={filtersOpened}
        onClose={closeFilters}
        centered
        withCloseButton={false}
        size="xl"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
        transitionProps={{ transition: "rotate-left" }}
        title="All filters"
      >
        <Box className={s.modalContent}>
          {dialogGroups.map((group) => (
            <section key={group.filter} className={s.modalGroup}>
              <h3 className={s.groupTitle}>{group.title}</h3>
              {group.scrolls ? (
                <ScrollArea h={220} offsetScrollbars>
                  <OptionList {...group} />
                </ScrollArea>
              ) : (
                <OptionList {...group} />
              )}
            </section>
          ))}

          <section>
            <h3 className={s.groupTitle}>Salary</h3>
            {salaryFields}
          </section>

          <Space h="lg" />

          <Group justify="space-between">
            {hasFilters() && (
              <Button color="gray" variant="outline" onClick={clearFilters}>
                Clear all
              </Button>
            )}
            <Button onClick={closeFilters}>Show results</Button>
          </Group>
        </Box>
      </Modal>

      <div className={s.panel}>
        <div className={s.group}>
          <header className={s.groupHeader}>
            <h2 className={s.groupTitle}>Filters</h2>
            <div className={s.groupButtons}>
              {hasFilters() && (
                <Button
                  color="gray"
                  size="compact-xs"
                  variant="outline"
                  onClick={clearFilters}
                >
                  Clear all
                </Button>
              )}
            </div>
          </header>
          <div className={s.groupContent}>
            <Button
              size="sm"
              leftSection={<IconAdjustments size={14} />}
              rightSection={<IconChevronRight size={14} />}
              onClick={openFilters}
              fullWidth
            >
              See all filters
            </Button>
          </div>
        </div>
        <ListPanelGroup group={categories} />
        <ListPanelGroup group={technologies} />
        <PanelGroup filter="salary" title="Salary">
          {salaryFields}
        </PanelGroup>
        <ListPanelGroup group={seniority} />
        <ListPanelGroup group={workMode} />
        <ListPanelGroup group={locations} />
        <ListPanelGroup group={companies} />
      </div>
    </>
  );
}
