// Criar módulo AngularJS
var app = angular.module('adminApp', []);

// Controller principal
app.controller('AdminController', function($scope) {
    
    // Usuário selecionado
    $scope.selectedUser = {};
    
    // Função para selecionar um usuário
    $scope.selectUser = function(user) {
        $scope.selectedUser = user;
        console.log('Usuário selecionado:', user.name);
    };

    // Função para adicionar permissão ao usuário selecionado
    $scope.addPermissionToUser = function(routine) {
        if (!$scope.selectedUser.id) {
            alert('Selecione um usuário primeiro!');
            return;
        }

        // Verificar se a permissão já existe
        var existingPermission = $scope.userPermissions.find(function(permission) {
            return permission.userId === $scope.selectedUser.id && permission.routineCode === routine.code;
        });

        if (existingPermission) {
            alert('Esta rotina já foi atribuída ao usuário!');
            return;
        }

        // Adicionar nova permissão
        var newPermission = {
            userId: $scope.selectedUser.id,
            routineId: routine.id,
            routineCode: routine.code,
            routineName: routine.name
        };

        $scope.userPermissions.push(newPermission);
        console.log('Permissão adicionada:', newPermission);
    };

    // Função para remover permissão do usuário selecionado
    $scope.removePermission = function(permission) {
        var index = $scope.userPermissions.indexOf(permission);
        if (index > -1) {
            $scope.userPermissions.splice(index, 1);
            console.log('Permissão removida:', permission);
        }
    };
    $scope.users = [
        { id: 1, name: 'João Silva', status: 'Ativo' },
        { id: 2, name: 'Maria Santos', status: 'Ativo' },
        { id: 3, name: 'Pedro Oliveira', status: 'Inativo' },
        { id: 4, name: 'Ana Costa', status: 'Ativo' }
    ];

    // Dados de rotinas disponíveis
    $scope.routines = [
        { id: 1, code: '001', name: 'Consultar Usuários' },
        { id: 2, code: '002', name: 'Criar Relatório' },
        { id: 3, code: '003', name: 'Gerenciar Permissões' },
        { id: 4, code: '004', name: 'Auditar Acessos' }
    ];

    // Dados de permissões por usuário e rotina
    $scope.userPermissions = [
        { userId: 1, routineId: 1, routineCode: '001', routineName: 'Consultar Usuários' },
        { userId: 1, routineId: 3, routineCode: '003', routineName: 'Gerenciar Permissões' },
        { userId: 2, routineId: 2, routineCode: '002', routineName: 'Criar Relatório' },
        { userId: 4, routineId: 4, routineCode: '004', routineName: 'Auditar Acessos' }
    ];

    // Dados de permissões do usuário
    $scope.permissions = [
        { name: 'Ler', granted: true },
        { name: 'Criar', granted: true },
        { name: 'Editar', granted: false },
        { name: 'Deletar', granted: false },
        { name: 'Gerenciar Usuários', granted: true }
    ];

    // Dados de usuários que acessam rotinas
    $scope.usersAccess = [
        { name: 'João Silva', active: true },
        { name: 'Maria Santos', active: true },
        { name: 'Pedro Oliveira', active: false },
        { name: 'Ana Costa', active: true },
        { name: 'Carlos Mendes', active: true }
    ];

    // Função para adicionar novo usuário
    $scope.addUser = function() {
        var newId = $scope.users.length + 1;
        var newUser = {
            id: newId,
            name: 'Novo Usuário',
            status: 'Ativo'
        };
        $scope.users.push(newUser);
        alert('Novo usuário adicionado!');
    };

    // Função para adicionar nova rotina
    $scope.addRoutine = function() {
        var newRoutine = {
            name: 'Nova Rotina',
            description: 'Descrição da nova rotina'
        };
        $scope.routines.push(newRoutine);
        alert('Nova rotina adicionada!');
    };

    // Função para salvar permissões
    $scope.savePermissions = function() {
        console.log('Permissões salvas:', $scope.permissions);
        alert('Permissões atualizadas com sucesso!');
    };

    // Função para atualizar acessos
    $scope.refreshAccess = function() {
        console.log('Acessos atualizados:', $scope.usersAccess);
        alert('Acessos atualizados!');
    };
});
