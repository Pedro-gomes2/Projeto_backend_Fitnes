"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartidasController = void 0;
const common_1 = require("@nestjs/common");
const atividade_service_1 = require("../services/atividade.service");
const atividade_entity_1 = require("../entities/atividade.entity");
let PartidasController = class PartidasController {
    partidasService;
    constructor(partidasService) {
        this.partidasService = partidasService;
    }
    findAll() {
        return this.partidasService.findAll();
    }
    findById(id) {
        return this.partidasService.findById(id);
    }
    findAllByExercicio(esporte) {
        return this.partidasService.findAllByExercicio(esporte);
    }
    findAllByLocal(local) {
        return this.partidasService.findAllByLocal(local);
    }
    criar(partida) {
        return this.partidasService.criar(partida);
    }
    atualizar(id, dados) {
        return this.partidasService.atualizar(id, dados);
    }
    delete(id) {
        return this.partidasService.delete(id);
    }
};
exports.PartidasController = PartidasController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PartidasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PartidasController.prototype, "findById", null);
__decorate([
    (0, common_1.Get)('/esporte/:esporte'),
    __param(0, (0, common_1.Param)('esporte')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PartidasController.prototype, "findAllByExercicio", null);
__decorate([
    (0, common_1.Get)('/local/:local'),
    __param(0, (0, common_1.Param)('local')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PartidasController.prototype, "findAllByLocal", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [atividade_entity_1.Partida]),
    __metadata("design:returntype", Promise)
], PartidasController.prototype, "criar", null);
__decorate([
    (0, common_1.Put)('/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], PartidasController.prototype, "atualizar", null);
__decorate([
    (0, common_1.Delete)('/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PartidasController.prototype, "delete", null);
exports.PartidasController = PartidasController = __decorate([
    (0, common_1.Controller)('/partidas'),
    __metadata("design:paramtypes", [atividade_service_1.PartidasService])
], PartidasController);
//# sourceMappingURL=atividade.controller.js.map