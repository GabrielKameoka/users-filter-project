import { IFilterOptions } from "../interfaces/filter_opitons_interface";
import { IUser } from "../interfaces/user/user.interface";
import { isWithinInterval } from 'date-fns';

const FilterUsersListByDate = (startDate: Date | undefined, endDate: Date | undefined, usersList: IUser[]): IUser[] => {
    const DATE_NOT_SELECTED = startDate === undefined && endDate === undefined;

    if (DATE_NOT_SELECTED) {
        return usersList;
    }

    // Se apenas uma data foi selecionada, trata os casos individualmente
    if (startDate && endDate) {
        // Ambas as datas selecionadas - intervalo completo
        const checkDateInterval = (user: IUser) => isWithinInterval(new Date(user.dataCadastro), {
            start: startDate,
            end: endDate,
        });
        return usersList.filter(checkDateInterval);
    } else if (startDate) {
        // Apenas data inicial selecionada
        return usersList.filter(user => new Date(user.dataCadastro) >= startDate);
    } else if (endDate) {
        // Apenas data final selecionada
        return usersList.filter(user => new Date(user.dataCadastro) <= endDate);
    }

    return usersList;
}

const FilterUsersListByStatus = (status: boolean | undefined, usersList: IUser[]): IUser[] => {
    const STATUS_NOT_SELECTED = status === undefined;

    if (STATUS_NOT_SELECTED) {
        return usersList;
    }

    const filteredList = usersList.filter((user) => user.ativo === status);

    return filteredList;
}

const FilterUsersListByName = (name: string | undefined, usersList: IUser[]): IUser[] => {
    const NAME_NOT_TYPED = name === undefined;

    if (NAME_NOT_TYPED) {
        return usersList;//retorna se nao for nada aplicado no filtro
    }
    const filteredList = usersList.filter((user) => user.nome.toLowerCase().includes(name.toLowerCase()));

    return filteredList;
}

const FilterUsersList = (filterOptions: IFilterOptions, usersList: IUser[]): IUser[] => {
    let filteredList: IUser[] = usersList;

    filteredList = FilterUsersListByName(filterOptions.name, filteredList);
    filteredList = FilterUsersListByStatus(filterOptions.status, filteredList);
    filteredList = FilterUsersListByDate(filterOptions.startDate, filterOptions.endDate, filteredList);

    return filteredList;
}

export { FilterUsersList };