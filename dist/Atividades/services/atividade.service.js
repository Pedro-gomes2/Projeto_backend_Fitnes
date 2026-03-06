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
exports.PartidasService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const atividade_entity_1 = require("../entities/atividade.entity");
let PartidasService = class PartidasService {
    partidasRepository;
    constructor(partidasRepository) {
        this.partidasRepository = partidasRepository;
    }
    async findAll() {
        return this.partidasRepository.find();
    }
    async findById(id) {
        const partida = await this.partidasRepository.findOne({
            where: { id }
        });
        if (!partida) {
            throw new common_1.NotFoundException('Partida não encontrada');
        }
        return partida;
    }
    async findAllByExercicio(esporte) {
        const atividade = await this.partidasRepository.findOne({ where: { esporte: (0, typeorm_2.ILike)(`%${esporte}%`) } });
        if (!atividade) {
            throw new common_1.NotFoundException('Esporte não encontrado');
        }
        return atividade;
    }
    async findAllByLocal(local) {
        const lugar = await this.partidasRepository.findOne({ where: { local: (0, typeorm_2.ILike)(`%${local}%`) } });
        if (!lugar) {
            throw new common_1.NotFoundException('Local não encontrado');
        }
        return lugar;
    }
    async criar(partida) {
        return this.partidasRepository.save(partida);
    }
    async atualizar(id, dados) {
        const partida = await this.findById(id);
        Object.assign(partida, dados);
        return this.partidasRepository.save(partida);
    }
    async delete(id) {
        const partida = await this.findById(id);
        await this.partidasRepository.remove(partida);
    }
};
exports.PartidasService = PartidasService;
exports.PartidasService = PartidasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(atividade_entity_1.Partida)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PartidasService);
//# sourceMappingURL=atividade.service.js.map