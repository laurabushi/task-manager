import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectsService } from './projects.service';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Project and initial owner membership created.' })
  create(@Body() createProjectDto: CreateProjectDto) {
    return this.projectsService.create(createProjectDto);
  }

  @Get()
  @ApiOkResponse({ description: 'Projects owned by the temporary seeded current user.' })
  findAll() {
    return this.projectsService.findAll();
  }

  @Get(':projectId')
  @ApiOkResponse({ description: 'One project owned by the temporary seeded current user.' })
  @ApiNotFoundResponse({
    description: 'Project does not exist or is outside the current user scope.',
  })
  @ApiParam({ name: 'projectId', format: 'uuid' })
  findOne(@Param('projectId', ParseUUIDPipe) projectId: string) {
    return this.projectsService.findOne(projectId);
  }

  @Patch(':projectId')
  @ApiOkResponse({ description: 'Project updated.' })
  @ApiNotFoundResponse({
    description: 'Project does not exist or is outside the current user scope.',
  })
  @ApiParam({ name: 'projectId', format: 'uuid' })
  update(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Body() updateProjectDto: UpdateProjectDto,
  ) {
    return this.projectsService.update(projectId, updateProjectDto);
  }

  @Delete(':projectId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Project deleted.' })
  @ApiNotFoundResponse({
    description: 'Project does not exist or is outside the current user scope.',
  })
  @ApiParam({ name: 'projectId', format: 'uuid' })
  async remove(@Param('projectId', ParseUUIDPipe) projectId: string): Promise<void> {
    await this.projectsService.remove(projectId);
  }
}
