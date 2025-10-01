import React, { useState, useMemo } from 'react';
import { customerData } from '../data/mockData';
import { Customer } from '../types';

const ITEMS_PER_PAGE = 10;

const getStatusColor = (status: Customer['status']) => {
  switch (status) {
    case 'Active': return 'bg-green-500';
    case 'Lead': return 'bg-yellow-500';
    case 'Churned': return 'bg-red-500';
    default: return 'bg-gray-500';
  }
};

const Customers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCustomers = useMemo(() => {
    return customerData.filter(customer =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredCustomers.length / ITEMS_PER_PAGE);
  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold font-heading text-white">Clientes</h2>
        <input
          type="text"
          placeholder="Buscar cliente..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block w-full sm:w-64 p-2.5"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs text-gray-300 uppercase bg-gray-800">
            <tr>
              <th scope="col" className="px-6 py-3">Nombre</th>
              <th scope="col" className="px-6 py-3">Empresa</th>
              <th scope="col" className="px-6 py-3">Estado</th>
              <th scope="col" className="px-6 py-3">Fecha de Alta</th>
            </tr>
          </thead>
          <tbody>
            {paginatedCustomers.map(customer => (
              <tr key={customer.id} className="bg-gray-900 border-b border-gray-700 hover:bg-gray-800">
                <th scope="row" className="flex items-center px-6 py-4 text-white whitespace-nowrap">
                  <img className="w-10 h-10 rounded-full" src={customer.avatar} alt={`${customer.name} avatar`} />
                  <div className="pl-3">
                    <div className="text-base font-semibold">{customer.name}</div>
                    <div className="font-normal text-gray-500">{customer.email}</div>
                  </div>
                </th>
                <td className="px-6 py-4">{customer.company}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className={`h-2.5 w-2.5 rounded-full ${getStatusColor(customer.status)} mr-2`}></div>
                    {customer.status}
                  </div>
                </td>
                <td className="px-6 py-4">{customer.signupDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
        <span>Mostrando {paginatedCustomers.length} de {filteredCustomers.length} clientes</span>
        <div className="inline-flex mt-2 xs:mt-0">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-l hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 text-sm font-medium text-white bg-gray-800 border-0 border-l border-gray-700 rounded-r hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default Customers;