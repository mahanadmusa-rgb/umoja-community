import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.type';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  // Get all communities or search by name
  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  // Get one community by ID
  findOne(id: string): Community {
    const community = this.communities.find(
      (item) => item.id === id,
    );

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${id} not found`,
      );
    }

    return community;
  }

  // Create a new community
  create(data: {
    name: string;
    description: string;
    type: string;
  }): Community {
    const newCommunity: Community = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(newCommunity);

    return newCommunity;
  }
}
