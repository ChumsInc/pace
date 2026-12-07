import {type ChangeEvent, useId} from 'react';
import FormLabel from 'react-bootstrap/FormLabel';
import FormSelect from 'react-bootstrap/FormSelect';
import InputGroup from 'react-bootstrap/InputGroup';
import {usePaceDate} from "@/components/pace-date/usePaceDate.ts";

const years = [-10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1];

export default function YearSelect() {
    const {paceYear, setPaceYear} = usePaceDate();
    const selectId = useId();
    const currentYear = new Date().getFullYear();


    const yearChangeHandler = (ev: ChangeEvent<HTMLSelectElement>) => {
        setPaceYear(ev.target.value)
    }

    return (
        <InputGroup>
            <InputGroup.Text>
                <FormLabel htmlFor={selectId} column="sm">
                    Year
                </FormLabel>
            </InputGroup.Text>
            <FormSelect id={selectId} value={paceYear} onChange={yearChangeHandler}>
                {years.map(y => currentYear + y)
                    .sort()
                    .reverse()
                    .map(year => (
                        <option key={year} value={year.toString()}>{year.toString()}</option>))}
            </FormSelect>
        </InputGroup>
    )
}
