import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { InvoiceModel } from '../../Models/InvoiceModel';

export default function InvoicesTable(invoices: InvoiceModel[]) {
    return (
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell>Fatura N°</TableCell>
                        <TableCell align="right">Id do produto</TableCell>
                        <TableCell align="right">Id da compania</TableCell>
                        <TableCell align="right">Valor do produto</TableCell>
                        <TableCell align="right">Status estorno</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {invoices.map((i, index) => (
                        <TableRow
                            key={index}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell component="th" scope="row">{i.invoiceId}</TableCell>
                            <TableCell align="right">{i.transacation.sale.productId}</TableCell>
                            <TableCell align="right">{i.transacation.sale.companyId}</TableCell>
                            <TableCell align="right">{i.transacation.sale.value}</TableCell>
                            <TableCell align="right">{i.transacation.refund.is_reversal ? "Estorno solicitado": "Estorno não solicitado" }</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
