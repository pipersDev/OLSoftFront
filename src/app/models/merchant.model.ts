export interface Merchant {
    merchantId?:        number;
    name:              string;
    municipality:      string;
    phone:             string;
    email:             string;
    recordDate:        Date;
    state:             string;
    updateDate?:        Date;
    updateUser?:        string;
}